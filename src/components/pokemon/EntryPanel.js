import React from "react";
import FavoriteButton from "../FavoriteButton";
import TypeBadge from "../TypeBadge";
import { ScreenHeader } from "../Screen";
import { formatMeasure, padId } from "../../lib/pokemon";

/** Écran principal de la fiche : identité, description et mensurations. */
export default function EntryPanel({ pokemon }) {
  const readouts = [
    ["Taille", formatMeasure(pokemon.height, "m")],
    ["Poids", formatMeasure(pokemon.weight, "kg")],
    ["Exp. base", pokemon.baseExperience ?? "—"],
  ];

  return (
    <div className="screen screen-panel p-5 sm:p-6">
      <ScreenHeader>
        <span>Entrée N°{padId(pokemon.id)}</span>
        <FavoriteButton id={pokemon.id} name={pokemon.name} variant="screen" />
      </ScreenHeader>
      <h1 className="glow mt-3 text-4xl font-bold uppercase leading-none tracking-wide sm:text-5xl">{pokemon.name}</h1>
      {pokemon.genus && <p className="mt-2 font-medium text-white/60">{pokemon.genus}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {pokemon.types.map((type) => (
          <TypeBadge key={type} type={type} size="lg" />
        ))}
      </div>
      {pokemon.description && (
        <p className="mt-5 border-l-2 border-[color:var(--type)] pl-4 leading-relaxed text-white/80">{pokemon.description}</p>
      )}
      <dl className="mt-6 grid grid-cols-3 gap-2">
        {readouts.map(([label, value]) => (
          <div key={label} className="readout">
            <dt className="font-pixel text-[10px] uppercase text-white/50">{label}</dt>
            <dd className="glow mt-1 text-lg font-bold text-phosphor sm:text-xl">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
