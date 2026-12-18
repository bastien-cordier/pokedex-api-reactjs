import { useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { rememberListUrl } from "../lib/navigation";

/** Filtres de la liste, stockés dans l'URL (?q=…&type=…&fav=1) pour survivre à la navigation. */
export default function usePokedexFilters() {
  const [params, setParams] = useSearchParams();
  const search = params.toString();

  useEffect(() => rememberListUrl(search), [search]);

  const update = useCallback(
    (key, value) => {
      const next = new URLSearchParams(params);
      if (value) next.set(key, value);
      else next.delete(key);
      setParams(next, { replace: true });
    },
    [params, setParams]
  );

  return {
    query: params.get("q") ?? "",
    type: params.get("type") ?? "",
    onlyFavorites: params.get("fav") === "1",
    setQuery: useCallback((value) => update("q", value), [update]),
    setType: useCallback((value) => update("type", value), [update]),
    setOnlyFavorites: useCallback((value) => update("fav", value ? "1" : ""), [update]),
    reset: useCallback(() => setParams({}, { replace: true }), [setParams]),
  };
}
