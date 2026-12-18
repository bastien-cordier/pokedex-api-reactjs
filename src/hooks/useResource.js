import { useCallback, useEffect, useState } from "react";

/**
 * Charge une ressource asynchrone identifiée par `key`.
 * `getCached(key)` est lu de façon synchrone pour un affichage immédiat quand la donnée est déjà en cache.
 */
export default function useResource(key, getCached, load) {
  const [state, setState] = useState(() => ({ key, data: getCached(key), error: null }));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const cached = getCached(key);
    if (cached) {
      setState((prev) => (prev.key === key && prev.data === cached ? prev : { key, data: cached, error: null }));
      return undefined;
    }

    let active = true;
    setState({ key, data: null, error: null });
    load(key).then(
      (data) => active && setState({ key, data, error: null }),
      (error) => active && setState({ key, data: null, error })
    );
    return () => {
      active = false;
    };
  }, [key, attempt, getCached, load]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  // Pendant le rendu qui suit un changement de clé, on n'expose jamais les données de l'ancienne clé.
  const current = state.key === key ? state : { data: getCached(key), error: null };
  return { data: current.data, error: current.error, retry };
}
