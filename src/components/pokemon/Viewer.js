import React from "react";
import { Bezel } from "../Screen";
import { padId } from "../../lib/pokemon";

/** Écran de la visionneuse : viseur, numéro et sprite qui « se numérise ». */
export default function Viewer({ pokemon }) {
  return (
    <Bezel>
      <div className="screen viewer">
        <div className="reticle" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <span className="glow absolute left-7 top-6 z-[3] font-pixel text-sm text-phosphor">N°{padId(pokemon.id)}</span>
        <span className="absolute right-7 top-6 z-[3] font-pixel text-[11px] uppercase text-phosphor/80">
          <span className="blink">●</span> Analyse
        </span>
        <img
          className="viewer__sprite"
          src={pokemon.sprite}
          alt={pokemon.name}
          decoding="async"
          width="512"
          height="512"
        />
        <span className="viewer__scan" aria-hidden="true" />
      </div>
    </Bezel>
  );
}
