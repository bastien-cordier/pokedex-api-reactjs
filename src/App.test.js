import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

const API = "https://pokeapi.co/api/v2";
const SLUGS = { 1: "bulbasaur", 4: "charmander" };
const slugOf = (id) => SLUGS[id] ?? `pokemon-${id}`;
const idOf = (key) => (/^\d+$/.test(key) ? Number(key) : Number(Object.keys(SLUGS).find((id) => SLUGS[id] === key)));

const fr = (fields) => ({ language: { name: "fr" }, ...fields });
const respond = (data, status = 200) => Promise.resolve({ ok: status < 400, status, json: () => Promise.resolve(data) });
const slot = (id) => ({ slot: 1, pokemon: { name: slugOf(id), url: `${API}/pokemon/${id}/` } });

const fixtures = {
  type: (name) => ({
    name,
    pokemon:
      name === "grass" ? [slot(1)] : name === "fire" ? [slot(4)] : name === "normal" ? Array.from({ length: 151 }, (_, i) => i + 1).filter((id) => !SLUGS[id]).map(slot) : [],
  }),
  "pokemon-species": (id) => ({
    id,
    name: slugOf(id),
    names: [fr({ name: { 1: "Bulbizarre", 4: "Salamèche" }[id] ?? `Pokémon ${id}` })],
    genera: [fr({ genus: "Pokémon Graine" })],
    flavor_text_entries: [fr({ flavor_text: "Une étrange\fgraine a été\nplantée." })],
  }),
  pokemon: (id) => ({
    id,
    name: slugOf(id),
    height: 7,
    weight: 69,
    base_experience: 64,
    types: [{ type: { name: "grass" } }],
    stats: [{ stat: { name: "hp" }, base_stat: 45 }],
    abilities: [{ ability: { name: "overgrow" }, is_hidden: false }],
    cries: { latest: "1.ogg" },
  }),
  ability: () => ({ names: [fr({ name: "Engrais" })] }),
};

// Create React App active « resetMocks » : les implémentations sont redéfinies avant chaque test.
beforeEach(() => {
  window.scrollTo = jest.fn();
  global.fetch = jest.fn((url) => {
    const [resource, key] = url.replace(`${API}/`, "").split("/");
    if (resource === "type" || resource === "ability") return respond(fixtures[resource](key));
    const id = idOf(key);
    return Number.isNaN(id) ? respond({}, 404) : respond(fixtures[resource](id));
  });
});

const renderAt = (path) => {
  window.history.pushState({}, "", path);
  return render(<App />);
};

test("affiche la liste avec les noms français et la met en cache", async () => {
  renderAt("/");

  expect(await screen.findByRole("heading", { name: "Bulbizarre" })).toBeInTheDocument();
  expect(screen.getByText("N°001")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Plante" })).toBeInTheDocument();

  const cache = JSON.parse(window.localStorage.getItem("pokedex:cache:v1"));
  expect(cache.summaries).toHaveLength(151);
});

test("recherche sans accents et par numéro", async () => {
  renderAt("/");
  const input = await screen.findByRole("searchbox", { name: "Rechercher un Pokémon" });

  userEvent.type(input, "salameche");
  expect(await screen.findByRole("heading", { name: "Salamèche" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Bulbizarre" })).not.toBeInTheDocument();

  userEvent.clear(input);
  userEvent.type(input, "#001");
  expect(await screen.findByRole("heading", { name: "Bulbizarre" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Salamèche" })).not.toBeInTheDocument();
});

test("enregistre un favori dans le localStorage et filtre la liste", async () => {
  renderAt("/");

  userEvent.click(await screen.findByRole("button", { name: "Ajouter Bulbizarre aux favoris" }));

  expect(JSON.parse(window.localStorage.getItem("pokedex:favorites"))).toEqual([1]);
  expect(screen.getByRole("button", { name: "Retirer Bulbizarre des favoris" })).toHaveAttribute("aria-pressed", "true");

  userEvent.click(screen.getByRole("button", { name: /Favoris/ }));

  expect(await screen.findByRole("heading", { name: "Bulbizarre" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Pokémon 2" })).not.toBeInTheDocument();
});

test("affiche la fiche avec la description et les talents en français", async () => {
  renderAt("/bulbasaur");

  expect(await screen.findByRole("heading", { level: 1, name: "Bulbizarre" })).toBeInTheDocument();
  expect(screen.getByText("Une étrange graine a été plantée.")).toBeInTheDocument();
  expect(within(screen.getByText("Talents").parentElement).getByText("Engrais")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Pokémon suivant, N°002" })).toHaveAttribute("href", "/pokemon-2");
});

test("affiche un écran 404 pour un Pokémon inconnu", async () => {
  renderAt("/missingno");
  expect(await screen.findByRole("heading", { name: "Pokémon inconnu" })).toBeInTheDocument();
});
