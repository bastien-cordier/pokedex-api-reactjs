import React from "react";
import { StarIcon } from "./icons";
import { toggleFavorite, useIsFavorite } from "../lib/favorites";

/** Bouton favori : « card » sur les entrées de la liste, « screen » sur l'écran de la fiche. */
export default function FavoriteButton({ id, name, variant = "card" }) {
  const active = useIsFavorite(id);
  const label = active ? `Retirer ${name} des favoris` : `Ajouter ${name} aux favoris`;

  return (
    <button
      type="button"
      className={variant === "screen" ? "screen-btn" : "fav-btn"}
      aria-pressed={active}
      aria-label={variant === "card" ? label : undefined}
      title={label}
      onClick={() => toggleFavorite(id)}
    >
      <StarIcon />
      {variant === "screen" && <span>{active ? "Favori" : "Ajouter aux favoris"}</span>}
    </button>
  );
}
