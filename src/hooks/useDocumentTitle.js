import { useEffect } from "react";

const DEFAULT_TITLE = "Pokédex";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ?? DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
