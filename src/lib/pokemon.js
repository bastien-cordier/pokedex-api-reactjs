export const MAX_ID = 151;

/** Couleur et libellé français de chaque type, dans l'ordre d'affichage des filtres. */
export const TYPES = {
  normal: { label: "Normal", color: "#B4B6AE" },
  fire: { label: "Feu", color: "#FF8A3D" },
  water: { label: "Eau", color: "#4A9BFF" },
  grass: { label: "Plante", color: "#4CD26B" },
  electric: { label: "Électrik", color: "#FFD02A" },
  ice: { label: "Glace", color: "#5FDCEB" },
  fighting: { label: "Combat", color: "#F0624C" },
  poison: { label: "Poison", color: "#B86BEA" },
  ground: { label: "Sol", color: "#E0A85A" },
  flying: { label: "Vol", color: "#8FB2FF" },
  psychic: { label: "Psy", color: "#FF6A9E" },
  bug: { label: "Insecte", color: "#A6CF35" },
  rock: { label: "Roche", color: "#C9B377" },
  ghost: { label: "Spectre", color: "#8C74D9" },
  dragon: { label: "Dragon", color: "#6E78FF" },
  dark: { label: "Ténèbres", color: "#8A7E78" },
  steel: { label: "Acier", color: "#86B4C9" },
  fairy: { label: "Fée", color: "#F59ADF" },
};

export const STAT_LABELS = {
  hp: "PV",
  attack: "Attaque",
  defense: "Défense",
  "special-attack": "Atq. Spé.",
  "special-defense": "Déf. Spé.",
  speed: "Vitesse",
};

/** Valeur qui remplit une jauge entière (les stats de base dépassent rarement 200). */
export const STAT_SCALE = 200;

export const typeColor = (type) => TYPES[type]?.color ?? TYPES.normal.color;
export const typeLabel = (type) => TYPES[type]?.label ?? type;

export const padId = (id) => String(id).padStart(3, "0");

export const neighborIds = (id) => ({
  prev: id > 1 ? id - 1 : null,
  next: id < MAX_ID ? id + 1 : null,
});

/** Minuscules sans accents, pour la recherche (« électhor » ⇢ « electhor »). */
export const normalizeText = (text) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const SPECIAL_NAMES = {
  "nidoran-f": "Nidoran♀",
  "nidoran-m": "Nidoran♂",
  "mr-mime": "Mr. Mime",
  farfetchd: "Farfetch’d",
};

/** Nom lisible à partir d'un identifiant de l'API (« solar-power » ⇢ « Solar Power »). */
export function formatName(slug) {
  if (SPECIAL_NAMES[slug]) return SPECIAL_NAMES[slug];
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

/** L'API renvoie la taille en décimètres et le poids en hectogrammes. */
export const formatMeasure = (value, unit) => `${(value / 10).toLocaleString("fr-FR")} ${unit}`;
