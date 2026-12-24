"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Chevron } from "./Icons";

const EVERY = 5000;
const EVERY_SINGLE = 7000; // one card at a time, on phones: longer to read it
const REST = 8000; // after a swipe or an arrow
const GLIDE = 1200;

/**
 * A row of cards that scrolls sideways. It's a plain scrolling list, so swiping, trackpads,
 * the keyboard and links straight to a card all work; the buttons and dots are extras.
 *
 * Left alone, it moves along by one card every few seconds, and turns round at each end. It
 * waits while the mouse is on a card or the keyboard is in the row, rests after a swipe, and stays still
 * for visitors who've asked for less motion.
 */
export function Carousel({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const step = useRef(0); // width of one screenful of cards
  const pitch = useRef(0); // from one card to the next
  const stopGlide = useRef<(() => void) | null>(null); // set while it's moving by itself
  const [pages, setPages] = useState(2); // more than one until measured, so the buttons have their place from the start
  const [page, setPage] = useState(0);

  const measure = useCallback(() => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const second = el?.children[1] as HTMLElement | undefined;
    if (!el || !first || !second) return setPages(1);
    const style = getComputedStyle(el);
    const px = (v: string) => parseFloat(v) || 0;
    const gap = second.offsetLeft - first.offsetLeft;
    const room = el.clientWidth - px(style.paddingLeft) - px(style.paddingRight) + px(style.columnGap);
    const perPage = Math.max(1, Math.floor((room + 2) / gap));
    const spare = el.scrollWidth - el.clientWidth;
    const count = spare < 8 ? 1 : Math.ceil(el.children.length / perPage);
    pitch.current = gap;
    step.current = perPage * gap;
    setPages(count);
    setPage(count === 1 ? 0 : el.scrollLeft > spare - 8 ? count - 1 : Math.min(count - 1, Math.round(el.scrollLeft / step.current)));
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    const size = new ResizeObserver(measure);
    size.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      size.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [measure]);

  useEffect(() => {
    const el = track.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mouse = matchMedia("(hover: hover)");
    let seen = false;
    let forward = true;
    let next = 0;
    let left = -1; // where it last stopped by itself
    const wait = (ms: number) => { next = performance.now() + ms; };
    const every = () => (step.current > pitch.current ? EVERY : EVERY_SINGLE);

    const glide = (to: number) => {
      const from = el.scrollLeft;
      left = to;
      const start = performance.now();
      let frame = 0;
      let settle: ReturnType<typeof setTimeout>;
      const stop = () => {
        cancelAnimationFrame(frame);
        clearTimeout(settle);
        el.style.scrollSnapType = el.style.scrollBehavior = "";
        stopGlide.current = null;
      };
      stopGlide.current = stop;
      el.style.scrollSnapType = "none";
      el.style.scrollBehavior = "auto";
      const draw = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / GLIDE));
        el.scrollLeft = from + (to - from) * (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
        if (t < 1) frame = requestAnimationFrame(draw);
        else settle = setTimeout(stop, 120); // once its last scroll event is in
      };
      frame = requestAnimationFrame(draw);
    };

    const tick = setInterval(() => {
      if (stopGlide.current || !pitch.current) return;
      const spare = el.scrollWidth - el.clientWidth;
      const held = (mouse.matches && el.querySelector("li:hover")) || el.parentElement?.querySelector(":focus-visible");
      if (!seen || document.hidden || held || spare < 8) return wait(every());
      if (performance.now() < next) return;
      if (el.scrollLeft > spare - 8) forward = false;
      else if (el.scrollLeft < 8) forward = true;
      const at = Math.round(el.scrollLeft / pitch.current) + (forward ? 1 : -1);
      glide(Math.max(0, Math.min(spare, at * pitch.current)));
      wait(GLIDE + every());
    }, 250);

    // A finger or a sideways wheel takes over from a move; scrolling the page past the row doesn't count.
    const touched = () => { stopGlide.current?.(); wait(every()); };
    const wheeled = (e: WheelEvent) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) touched(); };
    // The row lining itself up after a move, a pixel or so, isn't a visitor scrolling it.
    const scrolled = () => { if (!stopGlide.current && Math.abs(el.scrollLeft - left) > 4) wait(REST); };
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.5 });
    view.observe(el);
    el.addEventListener("pointerdown", touched);
    el.addEventListener("wheel", wheeled, { passive: true });
    el.addEventListener("scroll", scrolled, { passive: true });
    return () => {
      clearInterval(tick);
      stopGlide.current?.();
      view.disconnect();
      el.removeEventListener("pointerdown", touched);
      el.removeEventListener("wheel", wheeled);
      el.removeEventListener("scroll", scrolled);
    };
  }, []);

  const show = (n: number) => {
    stopGlide.current?.();
    track.current?.scrollTo({ left: n * step.current });
  };

  return (
    <div className={`carousel ${className}`}>
      <ul ref={track} className="carousel-track" tabIndex={0} aria-label={label}>
        {children}
      </ul>
      {pages > 1 && (
        <>
          <button type="button" className="carousel-arrow" data-back onClick={() => show(page - 1)} disabled={page === 0} aria-label={`${label}: previous`}><Chevron /></button>
          {pages > 8 ? (
            <span className="carousel-count">{page + 1} of {pages}</span>
          ) : (
            <span className="carousel-dots" aria-hidden>
              {Array.from({ length: pages }, (_, i) => <i key={i} data-on={i === page ? "" : undefined} />)}
            </span>
          )}
          <button type="button" className="carousel-arrow" onClick={() => show(page + 1)} disabled={page === pages - 1} aria-label={`${label}: next`}><Chevron /></button>
        </>
      )}
    </div>
  );
}
