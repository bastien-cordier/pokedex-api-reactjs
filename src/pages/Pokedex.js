import React, { useDeferredValue, useMemo } from "react";
import Card from "../components/Card";
import Header from "../components/Header";
import SearchInput from "../components/SearchInput";
import TypeFilters from "../components/TypeFilters";
import { Bezel, BootScreen, NetworkError, ScreenHeader, ScreenMessage } from "../components/Screen";
import useLoadProgress from "../hooks/useLoadProgress";
import usePokedexFilters from "../hooks/usePokedexFilters";
import useResource from "../hooks/useResource";
import { fetchPokedex, getCachedPokedex } from "../lib/api";
import { useFavorites } from "../lib/favorites";
import { availableTypes, filterPokedex } from "../lib/pokedex";
import { MAX_ID, padId, typeLabel } from "../lib/pokemon";

const EAGER_IMAGES = 12; // Première rangée visible : chargée tout de suite, le reste en différé.
const STAGGER_MS = 30;
const MAX_STAGGER = 24;

/** Isolé pour que la progression (151 mises à jour) ne fasse pas re-rendre toute la page. */
function LoadingScreen() {
  const progress = useLoadProgress();
  return <BootScreen label="Synchronisation des données" progress={progress} total={MAX_ID} />;
}

function EmptyScreen({ filters }) {
  if (filters.onlyFavorites && !filters.query && !filters.type) {
    return (
      <ScreenMessage
        code="Favoris // 000"
        title="Aucun favori"
        action={
          <button type="button" className="key" onClick={() => filters.setOnlyFavorites(false)}>
            Voir tout le Pokédex
          </button>
        }
      >
        Touchez l’étoile d’une entrée ou d’une fiche pour l’enregistrer ici. Vos favoris sont conservés sur cet appareil.
      </ScreenMessage>
    );
  }
  return (
    <ScreenMessage
      code="Résultat // 000"
      title="Aucune donnée"
      action={
        <button type="button" className="key" onClick={filters.reset}>
          Réinitialiser
        </button>
      }
    >
      {filters.query
        ? `Aucun Pokémon ne correspond à « ${filters.query} »${filters.type ? ` parmi le type ${typeLabel(filters.type)}` : ""}.`
        : "Aucun Pokémon ne correspond à ces filtres."}
    </ScreenMessage>
  );
}

function PokemonGrid({ pokemons }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(176px,1fr))] sm:gap-4">
      {pokemons.map((pokemon, i) => (
        <Card
          key={pokemon.id}
          pokemon={pokemon}
          delay={Math.min(i, MAX_STAGGER) * STAGGER_MS}
          eager={i < EAGER_IMAGES}
        />
      ))}
    </div>
  );
}

export default function Pokedex() {
  const filters = usePokedexFilters();
  const favorites = useFavorites();
  const { data: pokedex, error, retry } = useResource("kanto", getCachedPokedex, fetchPokedex);

  // La saisie reste fluide : le filtrage de la grille passe après la mise à jour du champ.
  const query = useDeferredValue(filters.query);
  const { type, onlyFavorites } = filters;

  const types = useMemo(() => (pokedex ? availableTypes(pokedex) : []), [pokedex]);
  const results = useMemo(
    () => (pokedex ? filterPokedex(pokedex, { query, type, onlyFavorites }, favorites) : []),
    [pokedex, query, type, onlyFavorites, favorites]
  );

  let content;
  if (error) content = <NetworkError onRetry={retry} />;
  else if (!pokedex) content = <LoadingScreen />;
  else if (results.length === 0) content = <EmptyScreen filters={filters} />;
  else content = <PokemonGrid pokemons={results} />;

  const status = [onlyFavorites && "Favoris", type && `Type ${typeLabel(type)}`].filter(Boolean).join(" · ");

  return (
    <>
      <Header active={!pokedex && !error} />

      <main className="mx-auto max-w-7xl px-4 pb-10 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,24rem)_1fr] lg:items-center lg:gap-8">
          <SearchInput
            value={filters.query}
            onChange={filters.setQuery}
            counter={pokedex ? `${padId(results.length)}/${pokedex.length}` : `---/${MAX_ID}`}
          />
          <TypeFilters
            types={types}
            activeType={type}
            onTypeChange={filters.setType}
            onlyFavorites={onlyFavorites}
            onFavoritesChange={filters.setOnlyFavorites}
            favoriteCount={favorites.length}
            disabled={!pokedex}
          />
        </div>

        <Bezel className="mt-8">
          <div className="screen p-3 sm:p-5">
            <ScreenHeader className="mb-4 border-b border-screen-line pb-3">
              <span>
                <span className="blink">●</span> Index · Kanto
              </span>
              <span className="tabular-nums">{status || `N°001 — N°${padId(MAX_ID)}`}</span>
            </ScreenHeader>
            {content}
          </div>
        </Bezel>
      </main>

      <footer className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pb-8 font-pixel text-[10px] uppercase text-white/70 sm:flex-row sm:justify-between sm:px-8">
        <span>Données : PokéAPI</span>
        <span>[ / ] Rechercher · Sur une fiche : [ ← → ] Naviguer · [ F ] Favori</span>
      </footer>
    </>
  );
}
