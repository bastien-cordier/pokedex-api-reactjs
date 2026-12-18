import React from "react";
import Abilities from "./pokemon/Abilities";
import ControlDeck from "./pokemon/ControlDeck";
import EntryPanel from "./pokemon/EntryPanel";
import StatsPanel from "./pokemon/StatsPanel";
import Viewer from "./pokemon/Viewer";
import { typeColor } from "../lib/pokemon";

/** Fiche complète, présentée comme un Pokédex ouvert : visionneuse à gauche, données à droite. */
export default function PokemonInfos({ pokemon, cry, backTo }) {
  return (
    <article
      className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_30px_minmax(0,1fr)] lg:gap-6"
      style={{ "--type": typeColor(pokemon.types[0]) }}
    >
      <section>
        <Viewer pokemon={pokemon} />
        <ControlDeck pokemon={pokemon} cry={cry} backTo={backTo} />
      </section>

      <div className="hinge hidden lg:block" aria-hidden="true" />

      <section className="flex flex-col gap-6">
        <EntryPanel pokemon={pokemon} />
        <StatsPanel stats={pokemon.stats} />
        <Abilities abilities={pokemon.abilities} />
      </section>
    </article>
  );
}
