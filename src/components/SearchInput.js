import React, { useRef } from "react";
import useKeydown from "../hooks/useKeydown";

/** Champ de recherche affiché sur l'écran LCD vert. « / » pour y aller, « Échap » pour en sortir. */
export default function SearchInput({ value, onChange, counter }) {
  const inputRef = useRef(null);

  useKeydown((event) => {
    const input = inputRef.current;
    const focused = document.activeElement === input;
    if (event.key === "/" && !focused) {
      event.preventDefault();
      input.focus();
    } else if (event.key === "Escape" && focused) {
      input.blur();
    }
  });

  return (
    <div className="lcd-frame">
      <label className="lcd flex items-center gap-3 px-4 py-2.5">
        <span aria-hidden="true" className="font-pixel text-sm">
          &gt;
        </span>
        <input
          ref={inputRef}
          type="search"
          aria-label="Rechercher un Pokémon"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="NOM OU NUMÉRO"
          autoComplete="off"
          spellCheck="false"
          className="relative z-[1] min-w-0 flex-1 bg-transparent text-lg font-semibold uppercase tracking-wider text-lcd-ink caret-lcd-ink placeholder:text-lcd-ink/50 focus:outline-none"
        />
        <span className="shrink-0 font-pixel text-[11px] tabular-nums opacity-70" aria-live="polite">
          {counter}
        </span>
      </label>
    </div>
  );
}
