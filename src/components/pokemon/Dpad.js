import React from "react";
import { Link } from "react-router-dom";
import { ChevronIcon } from "../icons";
import { pokemonPath } from "../../lib/api";
import { neighborIds, padId } from "../../lib/pokemon";

function DpadLink({ id, direction, label }) {
  const className = `dpad__btn dpad__${direction}`;
  if (!id) {
    return (
      <span className={`${className} is-disabled`} aria-hidden="true">
        <ChevronIcon direction={direction} />
      </span>
    );
  }
  return (
    <Link to={pokemonPath(id)} className={className} aria-label={`${label}, N°${padId(id)}`}>
      <ChevronIcon direction={direction} />
    </Link>
  );
}

/** Croix directionnelle : ← → Pokémon voisins, ↑ retour à la liste. */
export default function Dpad({ id, backTo }) {
  const { prev, next } = neighborIds(id);
  return (
    <nav className="dpad" aria-label="Navigation">
      <Link to={backTo} className="dpad__btn dpad__up" aria-label="Retour à la liste">
        <ChevronIcon direction="up" />
      </Link>
      <DpadLink id={prev} direction="left" label="Pokémon précédent" />
      <span className="dpad__center" aria-hidden="true" />
      <DpadLink id={next} direction="right" label="Pokémon suivant" />
      <span className="dpad__btn dpad__down is-disabled" aria-hidden="true">
        <ChevronIcon direction="down" />
      </span>
    </nav>
  );
}
