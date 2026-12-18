import React, { memo, useRef } from "react";
import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";
import TypeBadge from "./TypeBadge";
import { prefetchPokemon } from "../lib/api";
import { padId, typeColor } from "../lib/pokemon";

const PREFETCH_DELAY = 150; // Survol volontaire uniquement, pas un simple passage de la souris.

function Card({ pokemon, delay, eager }) {
  const timer = useRef(null);
  const prefetch = () => prefetchPokemon(pokemon.slug);

  return (
    <div className="entry-slot" style={{ "--type": typeColor(pokemon.types[0]), animationDelay: `${delay}ms` }}>
      <Link
        to={`/${pokemon.slug}`}
        className="entry"
        onPointerEnter={() => {
          timer.current = setTimeout(prefetch, PREFETCH_DELAY);
        }}
        onPointerLeave={() => clearTimeout(timer.current)}
        onFocus={prefetch}
      >
        <div className="entry__art">
          <span className="absolute left-2 top-1.5 z-[1] font-pixel text-[10px] text-phosphor/90">
            N°{padId(pokemon.id)}
          </span>
          {/* `loading` doit précéder `src` : React applique les attributs dans l'ordre et le navigateur
              lance le téléchargement dès que `src` est défini. */}
          <img
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="entry__sprite"
            src={pokemon.sprite}
            alt=""
            width="512"
            height="512"
          />
        </div>
        <div className="px-3 pb-3 pt-2.5">
          <h2 className="truncate text-[17px] font-semibold uppercase leading-tight tracking-wide text-white">
            {pokemon.name}
          </h2>
          <div className="mt-2 flex flex-wrap gap-1">
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>
        </div>
      </Link>
      <FavoriteButton id={pokemon.id} name={pokemon.name} />
    </div>
  );
}

export default memo(Card);
