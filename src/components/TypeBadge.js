import React from "react";
import { typeColor, typeLabel } from "../lib/pokemon";

export default function TypeBadge({ type, size }) {
  return (
    <span className={`tag${size === "lg" ? " tag--lg" : ""}`} style={{ "--type": typeColor(type) }}>
      {typeLabel(type)}
    </span>
  );
}
