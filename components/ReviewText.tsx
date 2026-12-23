"use client";

import { useEffect, useRef, useState } from "react";

/** The review, cut to the height of the card. When some is hidden, "Read more" opens the original on Google. */
export function ReviewText({ children, name, link }: { children: string; name: string; link?: string }) {
  const box = useRef<HTMLQuoteElement>(null);
  const [cut, setCut] = useState(children.length > 230);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const size = new ResizeObserver(() => setCut(el.scrollHeight > el.clientHeight + 2));
    size.observe(el);
    return () => size.disconnect();
  }, []);

  return (
    <>
      <blockquote ref={box} className="review-text">{children}</blockquote>
      {cut && link && (
        <a href={link} target="_blank" rel="noopener" className="review-more">
          Read more<span className="sr-only"> of {name}&rsquo;s review on Google</span>
        </a>
      )}
    </>
  );
}
