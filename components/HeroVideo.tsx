"use client";

import { useEffect, useRef } from "react";

/**
 * Plays silently behind the headline. It isn't fetched until the page itself has loaded, pauses
 * when scrolled out of view, and stays a still image for visitors who've asked for less
 * motion or less data.
 */
export function HeroVideo({ src, phoneSrc, poster }: { src: string; phoneSrc: string | null; poster: string | null }) {
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = film.current;
    if (!v) return;
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = () => {
      const square = v.clientWidth <= 700 && v.clientWidth < v.clientHeight * 1.2;
      v.src = phoneSrc && square ? phoneSrc : src;
      v.play().catch(() => {});
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.15 });
    seen.observe(v);
    return () => {
      seen.disconnect();
      window.removeEventListener("load", start);
    };
  }, [src, phoneSrc]);

  return (
    <video
      ref={film} className="hero-film" muted loop playsInline preload="none" poster={poster ?? undefined} aria-hidden tabIndex={-1}
    />
  );
}
