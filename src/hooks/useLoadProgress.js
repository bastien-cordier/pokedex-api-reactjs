import { useSyncExternalStore } from "react";
import { getProgress, subscribeProgress } from "../lib/api";

/** Nombre d'entrées déjà reçues pendant le premier chargement de la liste. */
export default function useLoadProgress() {
  return useSyncExternalStore(subscribeProgress, getProgress);
}
