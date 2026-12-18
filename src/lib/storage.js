/** Lecture / écriture JSON dans le localStorage, sans jamais lever d'erreur (navigation privée, quota…). */
export function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Stockage indisponible : les données restent valables en mémoire pour la session.
  }
}
