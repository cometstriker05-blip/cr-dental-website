import { site } from "@/content/site";
import { CR, RING, TOOTH, WORDMARK } from "./logo-paths";

/** Ring, tooth and "CR", centred on 0,0. Takes the text colour. */
export function MarkShapes() {
  return (
    <>
      <g fill="none" stroke="currentColor" className="mark-ring">
        {RING.thick.map((d) => <path key={d} d={d} strokeWidth="11.6" pathLength={1} />)}
        {RING.thin.map((d) => <path key={d} d={d} strokeWidth="4.5" pathLength={1} />)}
      </g>
      <path fill="currentColor" fillRule="evenodd" d={TOOTH.outer + TOOTH.hollow} />
      <path fill="currentColor" d={TOOTH.dot + TOOTH.shine} />
      <path fill="currentColor" fillRule="evenodd" d={CR} />
    </>
  );
}

/** The red disc, with "DENTAL CARE" in the logo's own lettering and the slogan under it. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <svg viewBox="-168 -168 336 336" className="logo-disc" aria-hidden focusable="false">
        <circle r="168" className="logo-ground" />
        <g className="logo-mark"><MarkShapes /></g>
      </svg>
      <span className="logo-side">
        <span className="sr-only">CR Dental Care. {site.slogan}</span>
        <svg viewBox="-344 -24 688 48" className="logo-word" aria-hidden focusable="false">
          <path fill="currentColor" fillRule="evenodd" d={WORDMARK} />
        </svg>
        <span className="logo-slogan" aria-hidden>{site.slogan.replace(", ", " | ")}</span>
      </span>
    </span>
  );
}

/** The back-lit acrylic sign on the wall of the clinic's reception. */
export function LitSign() {
  return (
    <div className="sign" aria-hidden>
      <svg viewBox="-200 -200 400 400" focusable="false">
        <defs>
          <radialGradient id="acrylic" cx="42%" cy="30%" r="80%">
            <stop offset="0" stopColor="#f3373f" />
            <stop offset=".5" stopColor="#dc151e" />
            <stop offset="1" stopColor="#ab0e15" />
          </radialGradient>
          <linearGradient id="gloss" x1="0" y1="0" x2=".5" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".26" />
            <stop offset=".42" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="stud" cx="35%" cy="30%" r="75%">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".55" stopColor="#c9ced2" />
            <stop offset="1" stopColor="#7d8488" />
          </radialGradient>
        </defs>
        <circle r="198" fill="url(#acrylic)" />
        <circle r="198" fill="url(#gloss)" />
        <circle r="197" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
        <g color="#fff8f4"><MarkShapes /></g>
        {[[0, -174], [174, 0], [0, 174], [-174, 0]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="6.5" fill="url(#stud)" />
        ))}
      </svg>
    </div>
  );
}
