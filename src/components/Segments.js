import React from "react";

/** Jauge à segments lumineux, façon afficheur d'appareil. */
export default function Segments({ value, max, count = 20, color, delay = 0, animate = true }) {
  const lit = value > 0 ? Math.max(1, Math.round(Math.min(value / max, 1) * count)) : 0;
  return (
    <div className="segments" style={color ? { "--seg": color } : undefined} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`segment${i < lit ? " is-on" : ""}`}
          style={animate && i < lit ? { animationDelay: `${delay + i * 28}ms` } : undefined}
        />
      ))}
    </div>
  );
}
