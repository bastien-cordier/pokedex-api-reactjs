import { availableTypes, filterPokedex } from "./pokedex";

const entry = (id, name, slug, types) => ({ id, name, slug, types, keywords: `${name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()} ${slug}` });

const pokedex = [
  entry(1, "Bulbizarre", "bulbasaur", ["grass", "poison"]),
  entry(4, "Salamèche", "charmander", ["fire"]),
  entry(25, "Pikachu", "pikachu", ["electric"]),
];
const ids = (list) => list.map((p) => p.id);

test.each([
  ["", [1, 4, 25]],
  ["salameche", [4]],
  ["SALAMÈCHE", [4]],
  ["charmander", [4]],
  ["25", [25]],
  ["#025", [25]],
  ["n°25", [25]],
  ["zzz", []],
])("recherche « %s »", (query, expected) => {
  expect(ids(filterPokedex(pokedex, { query }))).toEqual(expected);
});

test("filtre par type", () => {
  expect(ids(filterPokedex(pokedex, { type: "poison" }))).toEqual([1]);
});

test("filtre par favoris, combinable avec le type", () => {
  expect(ids(filterPokedex(pokedex, { onlyFavorites: true }, [4, 25]))).toEqual([4, 25]);
  expect(ids(filterPokedex(pokedex, { onlyFavorites: true, type: "fire" }, [4, 25]))).toEqual([4]);
  expect(ids(filterPokedex(pokedex, { onlyFavorites: false }, [4]))).toEqual([1, 4, 25]);
});

test("liste les types présents dans l'ordre d'affichage", () => {
  expect(availableTypes(pokedex)).toEqual(["fire", "grass", "electric", "poison"]);
});
