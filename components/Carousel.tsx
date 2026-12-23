"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Chevron } from "./Icons";

/**
 * A row of cards that scrolls sideways. It's a plain scrolling list, so swiping, trackpads,
 * the keyboard and links straight to a card all work; the buttons and dots are extras.
 */
export function Carousel({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const step = useRef(0); // width of one screenful of cards
  const [pages, setPages] = useState(2); // more than one until measured, so the buttons have their place from the start
  const [page, setPage] = useState(0);

  const measure = useCallback(() => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const second = el?.children[1] as HTMLElement | undefined;
    if (!el || !first || !second) return setPages(1);
    const style = getComputedStyle(el);
    const px = (v: string) => parseFloat(v) || 0;
    const pitch = second.offsetLeft - first.offsetLeft;
    const room = el.clientWidth - px(style.paddingLeft) - px(style.paddingRight) + px(style.columnGap);
    const perPage = Math.max(1, Math.floor((room + 2) / pitch));
    const spare = el.scrollWidth - el.clientWidth;
    const count = spare < 8 ? 1 : Math.ceil(el.children.length / perPage);
    step.current = perPage * pitch;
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

  const show = (n: number) => track.current?.scrollTo({ left: n * step.current });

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
