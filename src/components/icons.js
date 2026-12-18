import React from "react";

const ROTATION = { up: 0, right: 90, down: 180, left: -90 };

export const ChevronIcon = ({ direction = "up", className = "h-3 w-3" }) => (
  <svg aria-hidden="true" viewBox="0 0 12 12" className={className} style={{ transform: `rotate(${ROTATION[direction]}deg)` }}>
    <path d="M3 7.5 6 4.5l3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
  </svg>
);

export const StarIcon = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" />
  </svg>
);

export const SpeakerIcon = ({ className = "h-6 w-6" }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
    <path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" strokeLinecap="round" />
  </svg>
);
