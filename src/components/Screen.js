import React from "react";
import Segments from "./Segments";
import { padId } from "../lib/pokemon";

/** Cadre en plastique clair autour d'un écran, avec voyants et grille de haut-parleur. */
export function Bezel({ children, className = "" }) {
  return (
    <div className={`bezel-wrap ${className}`}>
      <div className="bezel">
        <div className="bezel__dots" aria-hidden="true">
          <span />
          <span />
        </div>
        {children}
        <span className="bezel__led" aria-hidden="true" />
        <div className="bezel__grille" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

/** Rangée d'en-tête d'un écran : libellés en police pixel, aux deux extrémités. */
export function ScreenHeader({ children, className = "" }) {
  return (
    <div className={`flex items-center justify-between gap-4 font-pixel text-[11px] uppercase text-phosphor/80 ${className}`}>
      {children}
    </div>
  );
}

export function BootScreen({ label, progress, total }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-6 px-6 text-center" role="status">
      <p className="glow font-pixel text-sm uppercase text-phosphor">
        {label}
        <span className="blink">_</span>
      </p>
      {total ? (
        <div className="w-full max-w-xs">
          <Segments value={progress} max={total} count={24} animate={false} />
          <p className="mt-3 font-pixel text-[11px] tabular-nums text-white/50">
            {padId(progress)} / {total}
          </p>
        </div>
      ) : null}
    </div>
  );
}

export function ScreenMessage({ code, title, children, action }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-6 py-16 text-center">
      <p className="glow font-pixel text-xs uppercase text-phosphor">{code}</p>
      <h2 className="mt-3 text-3xl font-bold uppercase tracking-wide">{title}</h2>
      {children && <p className="mt-3 max-w-sm leading-relaxed text-white/60">{children}</p>}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}

export function NetworkError({ onRetry }) {
  return (
    <ScreenMessage
      code="Erreur // réseau"
      title="Connexion perdue"
      action={
        <button type="button" className="key" onClick={onRetry}>
          Réessayer
        </button>
      }
    >
      Impossible de joindre la base de données PokéAPI. Vérifiez votre connexion puis réessayez.
    </ScreenMessage>
  );
}
