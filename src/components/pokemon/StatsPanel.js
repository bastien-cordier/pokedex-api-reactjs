import React from "react";
import Segments from "../Segments";
import { ScreenHeader } from "../Screen";
import { STAT_LABELS, STAT_SCALE } from "../../lib/pokemon";

/** Statistiques de base en jauges segmentées. */
export default function StatsPanel({ stats }) {
  const total = stats.reduce((sum, stat) => sum + stat.value, 0);

  return (
    <div className="screen screen-panel p-5 sm:p-6">
      <ScreenHeader className="mb-4">
        <span>Statistiques de base</span>
        <span>
          Total <span className="glow text-phosphor">{total}</span>
        </span>
      </ScreenHeader>
      <ul className="space-y-3">
        {stats.map((stat, i) => (
          <li key={stat.key} className="grid grid-cols-[5.25rem_2.25rem_1fr] items-center gap-3">
            <span className="text-sm font-medium text-white/60">{STAT_LABELS[stat.key] ?? stat.key}</span>
            <span className="text-right font-pixel text-xs tabular-nums">{stat.value}</span>
            <Segments value={stat.value} max={STAT_SCALE} color="var(--type)" delay={200 + i * 90} />
          </li>
        ))}
      </ul>
    </div>
  );
}
