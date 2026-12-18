import React from "react";
import { Link } from "react-router-dom";

/** Partie haute de l'appareil : lentille (lien d'accueil), voyants et marquage. */
export default function Header({ active = false }) {
  return (
    <header className="relative">
      <div className="mx-auto flex max-w-7xl items-start gap-4 px-4 pt-4 sm:gap-6 sm:px-8 sm:pt-6">
        <Link to="/" className={`lens${active ? " is-active" : ""}`} aria-label="Pokédex, accueil" />
        <div className="flex gap-2 pt-1.5" aria-hidden="true">
          <span className={`led led--red${active ? " is-blinking" : ""}`} />
          <span className="led led--yellow" />
          <span className="led led--green" />
        </div>
        <div className="ml-auto flex flex-col items-end gap-2 pt-1 text-right">
          <span className="brand-stamp text-2xl sm:text-4xl">Pokédex</span>
          <span className="font-pixel text-[10px] uppercase text-white/70">Modèle KT-151 · Kanto</span>
        </div>
      </div>
      <svg className="device-edge" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
        <path className="edge-plane" d="M0 0H1000V10H400L340 34H0Z" />
        <path className="edge-groove" d="M0 34H340L400 10H1000" />
        <path className="edge-light" d="M0 36.5H341L401 12.5H1000" />
      </svg>
    </header>
  );
}
