import { useCallback, useEffect, useRef, useState } from "react";

const VOLUME = 0.35;

/** Lecture du cri d'un Pokémon ; le son est coupé quand l'URL change ou que le composant disparaît. */
export default function useCry(url) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(
    () => () => {
      audioRef.current?.pause();
      audioRef.current = null;
      setPlaying(false);
    },
    [url]
  );

  const play = useCallback(() => {
    if (!url) return;
    audioRef.current?.pause();
    const audio = new Audio(url);
    audio.volume = VOLUME;
    audio.onended = () => setPlaying(false);
    audioRef.current = audio;
    setPlaying(true);
    audio.play().catch(() => setPlaying(false));
  }, [url]);

  return { play, playing, available: Boolean(url) };
}
