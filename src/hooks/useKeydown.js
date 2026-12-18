import { useEffect, useRef } from "react";

/** Écoute le clavier sur toute la page (hors combinaisons Cmd / Ctrl / Alt). */
export default function useKeydown(handler) {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    const listener = (event) => {
      if (!event.metaKey && !event.ctrlKey && !event.altKey) handlerRef.current(event);
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
}
