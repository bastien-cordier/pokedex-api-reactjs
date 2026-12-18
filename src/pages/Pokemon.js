import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import PokemonInfos from "../components/PokemonInfos";
import { ChevronIcon } from "../components/icons";
import { Bezel, BootScreen, NetworkError, ScreenMessage } from "../components/Screen";
import useCry from "../hooks/useCry";
import useDocumentTitle from "../hooks/useDocumentTitle";
import useKeydown from "../hooks/useKeydown";
import useResource from "../hooks/useResource";
import { fetchPokemon, getCachedPokemon, pokemonPath, prefetchPokemon } from "../lib/api";
import { toggleFavorite } from "../lib/favorites";
import { getListUrl } from "../lib/navigation";
import { neighborIds, padId } from "../lib/pokemon";

function NotFound({ name }) {
  return (
    <ScreenMessage
      code="Erreur // 404"
      title="Pokémon inconnu"
      action={
        <Link to="/" className="key key--plain">
          Retour à la liste
        </Link>
      }
    >
      Aucune entrée ne correspond à « {name} » dans la base de données de Kanto.
    </ScreenMessage>
  );
}

export default function Pokemon() {
  const { name } = useParams();
  const navigate = useNavigate();
  const backTo = getListUrl();

  const { data: pokemon, error, retry } = useResource(name, getCachedPokemon, fetchPokemon);
  const cry = useCry(pokemon?.cry);

  useDocumentTitle(pokemon && `${pokemon.name} · N°${padId(pokemon.id)} · Pokédex`);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [name]);

  // Précharge les voisins : la croix directionnelle et les flèches deviennent instantanées.
  useEffect(() => {
    if (!pokemon) return;
    const { prev, next } = neighborIds(pokemon.id);
    [prev, next].filter(Boolean).forEach(prefetchPokemon);
  }, [pokemon]);

  // ← → : Pokémon précédent / suivant. F : ajouter / retirer des favoris.
  useKeydown((event) => {
    if (!pokemon) return;
    if (event.key === "f" || event.key === "F") {
      toggleFavorite(pokemon.id);
      return;
    }
    const { prev, next } = neighborIds(pokemon.id);
    const target = { ArrowLeft: prev, ArrowRight: next }[event.key];
    if (target) navigate(pokemonPath(target));
  });

  let content;
  if (pokemon) {
    content = <PokemonInfos key={pokemon.id} pokemon={pokemon} cry={cry} backTo={backTo} />;
  } else {
    content = (
      <Bezel>
        <div className="screen">
          {!error && <BootScreen label="Analyse en cours" />}
          {error?.status === 404 && <NotFound name={name} />}
          {error && error.status !== 404 && <NetworkError onRetry={retry} />}
        </div>
      </Bezel>
    );
  }

  return (
    <>
      <Header active={!pokemon || cry.playing} />

      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-8">
        <div className="mb-6">
          <Link to={backTo} className="key key--plain">
            <ChevronIcon direction="left" />
            Liste
          </Link>
        </div>
        {content}
      </main>
    </>
  );
}
