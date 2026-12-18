import { useSyncExternalStore } from "react";
import { readJson, writeJson } from "./storage";

const STORAGE_KEY = "pokedex:favorites";
const listeners = new Set();

const read = () => {
  const value = readJson(STORAGE_KEY, []);
  return Array.isArray(value) ? value.filter(Number.isInteger) : [];
};

let favorites = read();

function emit() {
  listeners.forEach((listener) => listener());
}

// Un autre onglet a modifié les favoris : on se resynchronise.
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY || event.key === null) {
    favorites = read();
    emit();
  }
});

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function toggleFavorite(id) {
  favorites = favorites.includes(id) ? favorites.filter((fav) => fav !== id) : [...favorites, id].sort((a, b) => a - b);
  writeJson(STORAGE_KEY, favorites);
  emit();
}

/** Liste complète des numéros favoris. */
export const useFavorites = () => useSyncExternalStore(subscribe, () => favorites);

/** Statut d'un seul Pokémon : seul le composant concerné se met à jour quand on bascule ce favori. */
export const useIsFavorite = (id) => useSyncExternalStore(subscribe, () => favorites.includes(id));
