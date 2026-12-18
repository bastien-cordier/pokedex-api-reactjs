import { HttpError, getJson } from "./http";
import { readJson, writeJson } from "./storage";
import { MAX_ID, TYPES, formatName, normalizeText } from "./pokemon";

const API = "https://pokeapi.co/api/v2";
const SPRITES = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home";
const CACHE_KEY = "pokedex:cache:v1";
const CACHE_TTL = 30 * 24 * 60 * 60 * 1000; // Les données de Kanto sont figées ; le TTL couvre les corrections de PokéAPI.

/*
 * Deux niveaux de données :
 *  - le « résumé » (liste) : pokemon-species + type, beaucoup plus légers que /pokemon ;
 *  - les « détails » (fiche) : /pokemon + talents, chargés à la demande ou préchargés.
 * Les deux sont mis en cache en mémoire et dans le localStorage.
 */

/* ---------------- Normalisation ---------------- */

const frEntry = (list) => list?.find((entry) => entry.language.name === "fr");
const cleanText = (text) => text.replace(/\u00ad/g, "").replace(/\s+/g, " ").trim();
const idFromUrl = (url) => Number(url.split("/").filter(Boolean).pop());

function toSummary(species, types) {
  const name = frEntry(species.names)?.name ?? formatName(species.name);
  const descriptions = species.flavor_text_entries.filter((entry) => entry.language.name === "fr");
  return {
    id: species.id,
    slug: species.name,
    name,
    enName: formatName(species.name),
    genus: frEntry(species.genera)?.genus ?? null,
    description: descriptions.length ? cleanText(descriptions[descriptions.length - 1].flavor_text) : null,
    types,
    sprite: `${SPRITES}/${species.id}.png`,
    keywords: normalizeText(`${name} ${species.name}`),
  };
}

function toDetails(pokemon, abilityNames) {
  return {
    height: pokemon.height,
    weight: pokemon.weight,
    baseExperience: pokemon.base_experience,
    stats: pokemon.stats.map((s) => ({ key: s.stat.name, value: s.base_stat })),
    abilities: pokemon.abilities.map((a, i) => ({ slug: a.ability.name, name: abilityNames[i], hidden: a.is_hidden })),
    cry: pokemon.cries?.latest ?? pokemon.cries?.legacy ?? null,
  };
}

/* ---------------- Cache ---------------- */

const stored = readJson(CACHE_KEY, null);
const isFresh = Boolean(stored) && Date.now() - stored.createdAt < CACHE_TTL;
const createdAt = isFresh ? stored.createdAt : Date.now();

const summaries = new Map(isFresh ? stored.summaries.map((s) => [s.id, s]) : []);
const details = new Map(isFresh ? Object.entries(stored.details).map(([id, d]) => [Number(id), d]) : []);
const idsBySlug = new Map([...summaries.values()].map((s) => [s.slug, s.id]));
const entries = new Map(); // Fusion résumé + détails, mémorisée pour garder une identité stable entre les rendus.
const pending = new Map(); // Requêtes en cours, pour ne jamais lancer deux fois la même.

let pokedex = summaries.size === MAX_ID ? [...summaries.values()].sort((a, b) => a.id - b.id) : null;

function persist() {
  writeJson(CACHE_KEY, { createdAt, summaries: [...summaries.values()], details: Object.fromEntries(details) });
}

function remember(summary) {
  summaries.set(summary.id, summary);
  idsBySlug.set(summary.slug, summary.id);
  return summary;
}

function resolveId(key) {
  const normalized = String(key).toLowerCase();
  return /^\d+$/.test(normalized) ? Number(normalized) : idsBySlug.get(normalized);
}

function once(key, load) {
  if (!pending.has(key)) pending.set(key, load().finally(() => pending.delete(key)));
  return pending.get(key);
}

/* ---------------- Progression du chargement de la liste ---------------- */

let progress = 0;
const progressListeners = new Set();

function setProgress(value) {
  progress = value;
  progressListeners.forEach((listener) => listener());
}

export const getProgress = () => progress;

export function subscribeProgress(listener) {
  progressListeners.add(listener);
  return () => progressListeners.delete(listener);
}

/* ---------------- Liste ---------------- */

async function loadTypesById() {
  const types = await Promise.all(Object.keys(TYPES).map((type) => getJson(`${API}/type/${type}`)));
  const byId = new Map();
  types.forEach((type) =>
    type.pokemon.forEach(({ pokemon, slot }) => {
      const id = idFromUrl(pokemon.url);
      if (id > MAX_ID) return;
      const slots = byId.get(id) ?? [];
      slots[slot - 1] = type.name;
      byId.set(id, slots);
    })
  );
  return byId;
}

async function loadPokedex() {
  setProgress(0);
  const ids = Array.from({ length: MAX_ID }, (_, i) => i + 1);
  const [typesById, speciesList] = await Promise.all([
    loadTypesById(),
    Promise.all(
      ids.map((id) =>
        getJson(`${API}/pokemon-species/${id}`).then((species) => {
          setProgress(progress + 1);
          return species;
        })
      )
    ),
  ]);
  pokedex = speciesList.map((species) => remember(toSummary(species, typesById.get(species.id) ?? [])));
  persist();
  return pokedex;
}

export const getCachedPokedex = () => pokedex;
export const fetchPokedex = () => (pokedex ? Promise.resolve(pokedex) : once("pokedex", loadPokedex));

/* ---------------- Fiche ---------------- */

function getEntry(id) {
  if (!entries.has(id) && summaries.has(id) && details.has(id)) {
    entries.set(id, { ...summaries.get(id), ...details.get(id) });
  }
  return entries.get(id) ?? null;
}

const fetchAbilityName = (slug) =>
  once(`ability:${slug}`, () =>
    getJson(`${API}/ability/${slug}`)
      .then((ability) => frEntry(ability.names)?.name ?? formatName(slug))
      .catch(() => formatName(slug))
  );

async function loadPokemon(key) {
  const known = summaries.get(resolveId(key));
  const slug = known?.slug ?? String(key).toLowerCase();
  const [pokemon, species] = await Promise.all([
    getJson(`${API}/pokemon/${slug}`),
    known ? null : getJson(`${API}/pokemon-species/${slug}`),
  ]);
  if (pokemon.id > MAX_ID) throw new HttpError(404, slug); // Ce Pokédex couvre uniquement Kanto.

  const summary = known ?? remember(toSummary(species, pokemon.types.map((t) => t.type.name)));
  const abilityNames = await Promise.all(pokemon.abilities.map((a) => fetchAbilityName(a.ability.name)));
  details.set(summary.id, toDetails(pokemon, abilityNames));
  entries.delete(summary.id);
  persist();
  return getEntry(summary.id);
}

export const getCachedPokemon = (key) => getEntry(resolveId(key));

export function fetchPokemon(key) {
  const cached = getCachedPokemon(key);
  if (cached) return Promise.resolve(cached);
  return once(`pokemon:${resolveId(key) ?? String(key).toLowerCase()}`, () => loadPokemon(key));
}

/** Charge une fiche en arrière-plan (survol, voisins) ; les erreurs seront traitées à l'affichage. */
export function prefetchPokemon(key) {
  fetchPokemon(key).catch(() => {});
}

export const pokemonPath = (id) => `/${summaries.get(id)?.slug ?? id}`;
