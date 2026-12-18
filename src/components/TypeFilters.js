import React from "react";
import { StarIcon } from "./icons";
import { typeColor, typeLabel } from "../lib/pokemon";

/** Rangée de touches : favoris, puis « Tous » et un filtre par type. */
export default function TypeFilters({ types, activeType, onTypeChange, onlyFavorites, onFavoritesChange, favoriteCount, disabled }) {
  return (
    <div
      role="group"
      aria-label="Filtres"
      className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-2 pt-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
    >
      <button
        type="button"
        className="key key--plain"
        aria-pressed={onlyFavorites}
        onClick={() => onFavoritesChange(!onlyFavorites)}
        disabled={disabled}
      >
        <StarIcon className={`h-3.5 w-3.5 ${onlyFavorites ? "fill-current text-[#ffd23f]" : ""}`} />
        Favoris
        <span className="rounded bg-black/30 px-1.5 py-0.5 font-pixel text-[10px] tabular-nums">{favoriteCount}</span>
      </button>
      <span aria-hidden="true" className="mx-1 w-px shrink-0 self-stretch bg-black/20" />
      <button type="button" className="key" aria-pressed={!activeType} onClick={() => onTypeChange("")} disabled={disabled}>
        Tous
      </button>
      {types.map((type) => (
        <button
          key={type}
          type="button"
          className="key"
          style={{ "--type": typeColor(type) }}
          aria-pressed={activeType === type}
          onClick={() => onTypeChange(activeType === type ? "" : type)}
        >
          {typeLabel(type)}
        </button>
      ))}
    </div>
  );
}
