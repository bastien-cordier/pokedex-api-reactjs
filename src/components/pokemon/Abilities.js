import React from "react";

export default function Abilities({ abilities }) {
  return (
    <div>
      <p className="mb-3 font-pixel text-[11px] uppercase text-white/80">Talents</p>
      <ul className="flex flex-wrap gap-3">
        {abilities.map((ability) => (
          <li key={ability.slug} className="white-key">
            {ability.name}
            {ability.hidden && (
              <span className="rounded bg-[#26262b] px-1.5 py-0.5 font-pixel text-[9px] uppercase text-white">Caché</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
