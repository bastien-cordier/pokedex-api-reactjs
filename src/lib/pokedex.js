import { TYPES, normalizeText } from "./pokemon";

/** Types réellement présents dans la liste, dans l'ordre d'affichage. */
export const availableTypes = (pokedex) => Object.keys(TYPES).filter((type) => pokedex.some((p) => p.types.includes(type)));

/**
 * Filtre la liste par recherche (nom français sans accents, nom anglais, numéro « 25 », « #025 », « n°25 »),
 * par type et par favoris.
 */
export function filterPokedex(pokedex, { query = "", type = "", onlyFavorites = false }, favorites = []) {
  const text = normalizeText(query.trim());
  const number = text.replace(/^(n°|#)\s*/, "").replace(/^0+(?=\d)/, "");
  const favoriteIds = onlyFavorites ? new Set(favorites) : null;

  return pokedex.filter(
    (pokemon) =>
      (!favoriteIds || favoriteIds.has(pokemon.id)) &&
      (!type || pokemon.types.includes(type)) &&
      (!text || pokemon.keywords.includes(text) || String(pokemon.id) === number)
  );
}
