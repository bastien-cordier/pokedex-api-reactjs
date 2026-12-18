import React from "react";
import Dpad from "./Dpad";
import { SpeakerIcon } from "../icons";
import { useIsFavorite } from "../../lib/favorites";
import { padId } from "../../lib/pokemon";

/** Commandes sous la visionneuse : bouton du cri, LCD d'identification, croix directionnelle. */
export default function ControlDeck({ pokemon, cry, backTo }) {
  const isFavorite = useIsFavorite(pokemon.id);

  return (
    <div className="mt-8 flex items-center gap-4 sm:gap-6">
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          className={`round-btn${cry.playing ? " is-playing" : ""}`}
          onClick={cry.play}
          disabled={!cry.available}
          aria-label={`Écouter le cri de ${pokemon.name}`}
        >
          <SpeakerIcon />
        </button>
        <span className="font-pixel text-[10px] uppercase text-white/80">Cri</span>
      </div>

      <div className="lcd-frame min-w-0 flex-1">
        <div className="lcd px-4 py-3">
          <p className="font-pixel text-[10px] uppercase opacity-70">
            N°{padId(pokemon.id)} · {pokemon.enName}
          </p>
          <p className="truncate text-xl font-bold uppercase tracking-wide sm:text-2xl">
            {isFavorite && <span aria-hidden="true">★ </span>}
            {pokemon.name}
          </p>
          {pokemon.genus && <p className="truncate text-sm font-semibold">{pokemon.genus}</p>}
        </div>
      </div>

      <Dpad id={pokemon.id} backTo={backTo} />
    </div>
  );
}
