import { RING, TOOTH } from "./logo-paths";

/**
 * Drawings for the service cards, all in the logo's own manner: the left half is a line,
 * the right half is solid. Pale lines are the surroundings, red is the treatment.
 * A photo named after the service (public/media/service-implants.jpg …) replaces its drawing.
 */

const CROWN =
  "M150 150C147 127 137 113 137 90C137 63 156 53 175 60C186 64 192 68 200 68C208 68 214 64 225 60C244 53 263 63 263 90C263 113 253 127 250 150C234 157 166 157 150 150Z";

/** A tooth cut open: two roots, and the nerve that runs down them. */
const MOLAR =
  "M140 150C136 128 126 116 126 93C126 66 147 55 168 63C180 67 190 72 200 72C210 72 220 67 232 63C253 55 274 66 274 93C274 116 264 128 260 150C258 188 257 226 247 262C243 273 231 273 228 262C222 230 218 202 200 196C182 202 178 230 172 262C169 273 157 273 153 262C143 226 142 188 140 150Z";
const NERVE =
  "M168 100C176 111 188 114 200 114C212 114 224 111 232 100C238 114 240 130 240 146C243 182 243 214 238 246C234 214 229 180 217 158C212 150 206 148 200 148C194 148 188 150 183 158C171 180 166 214 162 246C157 214 157 182 160 146C160 130 162 114 168 100Z";

/** A shape drawn as a line on the left and solid on the right. `swap` is for what's inside it: solid, then white. */
function Halves({ d, id, swap, transform }: { d: string; id: string; swap?: boolean; transform?: string }) {
  return (
    <>
      <clipPath id={`${id}-l`}><rect x="0" y="0" width="200" height="300" /></clipPath>
      <clipPath id={`${id}-r`}><rect x="200" y="0" width="200" height="300" /></clipPath>
      <g clipPath={`url(#${id}-l)`}><path d={d} transform={transform} className={swap ? "art-fill" : "art-line"} /></g>
      <g clipPath={`url(#${id}-r)`}><path d={d} transform={transform} className={swap ? "art-paper" : "art-solid"} /></g>
    </>
  );
}

/** The logo's tooth. `s` scales it, x/y place its middle. */
function Tooth({ x, y, s, solid }: { x: number; y: number; s: number; solid?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(0 33)`}>
      <path d={TOOTH.outer + (solid ? "" : TOOTH.hollow)} fillRule="evenodd" className="art-fill" />
      {solid ? <path d={TOOTH.shine} className="art-paper" /> : <path d={TOOTH.shine} className="art-fill" />}
      <path d={TOOTH.dot} className="art-fill" />
    </g>
  );
}

/** Threads of an implant: a zigzag edge down one side and back up the other. */
const SCREW = (() => {
  const turns = 7, top = 176, pitch = 11.5;
  const r = (i: number) => 21 - i * 1.15;
  let right = "", left = "";
  for (let i = 0; i < turns; i++) {
    const y = top + i * pitch;
    right += `L${200 + r(i)} ${y + 3}L${200 + r(i)} ${y + 6}L${200 + r(i) - 6} ${y + pitch}`;
    left = `L${200 - r(i) + 6} ${y + pitch}L${200 - r(i)} ${y + 6}L${200 - r(i)} ${y + 3}` + left;
  }
  const end = top + turns * pitch;
  return `M185 ${top}L215 ${top}${right}C${200 + 5} ${end + 7} ${200 - 5} ${end + 7} ${200 - r(turns - 1) + 6} ${end}${left}Z`;
})();

/** Six upper front teeth, seen from the front. */
const FRONT = [
  { x: 70, w: 42, h: 108, canine: true }, { x: 117, w: 40, h: 100 }, { x: 171, w: 54, h: 116 },
  { x: 229, w: 54, h: 116 }, { x: 283, w: 40, h: 100 }, { x: 330, w: 42, h: 108, canine: true },
];
const front = ({ x, w, h, canine }: { x: number; w: number; h: number; canine?: boolean }, y = 98) => {
  const a = w / 2, n = a * 0.76, foot = y + h;
  const right = `C${x + a} ${y + h * 0.42} ${x + a + 1} ${y + h * 0.66} ${x + a - 1}`;
  const left = `C${x - a - 1} ${y + h * 0.66} ${x - a} ${y + h * 0.42} ${x - n} ${y + 14}Z`;
  const tip = canine
    ? ` ${foot - 26}C${x + a - 3} ${foot - 10} ${x + 7} ${foot + 2} ${x} ${foot + 2}C${x - 7} ${foot + 2} ${x - a + 3} ${foot - 10} ${x - a + 1} ${foot - 26}`
    : ` ${foot - 12}C${x + a - 2} ${foot - 3} ${x + a - 8} ${foot} ${x + a - 13} ${foot}H${x - a + 13}C${x - a + 8} ${foot} ${x - a + 2} ${foot - 3} ${x - a + 1} ${foot - 12}`;
  return `M${x - n} ${y + 14}C${x - n} ${y - 4} ${x + n} ${y - 4} ${x + n} ${y + 14}${right}${tip}${left}`;
};

const ART: Record<string, React.ReactNode> = {
  implants: (
    <>
      <path className="art-pale" d="M20 172C54 158 96 158 128 170M272 170C304 158 346 158 380 172" />
      <path className="art-pale" d="M34 158C30 128 22 114 22 92C22 64 40 56 60 62C70 66 76 68 82 68C90 68 96 65 104 63C116 64 124 74 123 92C122 114 114 130 111 156M289 156C286 130 278 114 277 92C276 74 284 64 296 63C304 65 310 68 318 68C324 68 330 66 340 62C360 56 378 64 378 92C378 114 370 128 366 158" />
      <Halves id="a-imp-c" d={CROWN} />
      <Halves id="a-imp-a" d="M182 154H218L214 176H186Z" />
      <Halves id="a-imp-s" d={SCREW} />
    </>
  ),
  "root-canal": (
    <>
      <path className="art-pale" d="M34 166C66 150 100 150 128 160M272 160C300 150 334 150 366 166" />
      <Halves id="a-rct-t" d={MOLAR} transform="translate(0 -15)" />
      <Halves id="a-rct-n" d={NERVE} transform="translate(0 -15)" swap />
    </>
  ),
  crowns: (
    <>
      <path className="art-pale" d="M148 128V162M252 128V162" strokeDasharray="3 8" />
      <Halves id="a-crn-c" d={CROWN} transform="translate(0 -30)" />
      <Halves id="a-crn-s" d="M166 238C168 214 172 196 178 180C184 172 192 176 200 176C208 176 216 172 222 180C228 196 232 214 234 238Z" />
      <path className="art-pale" d="M40 240C80 226 124 228 160 242M240 242C276 228 320 226 360 240" />
      <path className="art-line" d="M158 246C154 262 156 274 160 288" />
      <path className="art-line" d="M242 246C246 262 244 274 240 288" />
    </>
  ),
  braces: (
    <>
      {FRONT.slice(0, 3).map((t) => <path key={t.x} className="art-line" d={front(t)} />)}
      {FRONT.slice(3).map((t) => <path key={t.x} className="art-solid" d={front(t)} />)}
      <path className="art-line" d="M26 147C88 156 140 158 200 158" />
      <path className="art-knock" d="M203 158C260 158 308 156 349 151" />
      <path className="art-line" d="M354 150.500L374 147" />
      {FRONT.map((t, i) => <rect key={t.x} className={i < 3 ? "art-fill" : "art-paper"} x={t.x - 9} y={[142, 146, 148, 148, 146, 142][i]} width="18" height="19" rx="3" />)}
    </>
  ),
  children: (
    <>
      <path className="art-pale" d="M58 268H342" />
      <Tooth x={158} y={150} s={1.62} />
      <Tooth x={288} y={204} s={0.9} solid />
    </>
  ),
  cleaning: (
    <>
      <path className="art-line" style={{ strokeWidth: 13 }} d="M262 190L352 280" />
      <circle cx="190" cy="126" r="99" className="art-paper" />
      <g transform="translate(190 126) scale(.68)" className="art-ring">
        {RING.thick.map((d) => <path key={d} d={d} strokeWidth="13" />)}
        {RING.thin.map((d) => <path key={d} d={d} strokeWidth="6.5" />)}
      </g>
      <Tooth x={190} y={126} s={0.98} />
    </>
  ),
  whitening: (
    <>
      <path className="art-line" d="M44 72H356" style={{ strokeWidth: 8 }} />
      {[1, 0.62, 0.36, 0.16, 0].map((o, i) => {
        const t = { x: 72 + i * 64, w: 50, h: 118 };
        return (
          <g key={t.x}>
            <path className="art-line" d={`M${t.x} 78V112`} />
            <path className="art-line" d={front(t, 114)} style={{ fill: "var(--red)", fillOpacity: o }} />
          </g>
        );
      })}
    </>
  ),
  emergency: (
    <>
      <clipPath id="a-emg-l"><path d="M0 0H206L188 62L214 104L184 146L208 196L196 300H0Z" /></clipPath>
      <clipPath id="a-emg-r"><path d="M400 0H206L188 62L214 104L184 146L208 196L196 300H400Z" /></clipPath>
      <g transform="translate(-9 0) rotate(-3 200 250)">
        <g clipPath="url(#a-emg-l)"><g transform="translate(200 158) scale(1.68) translate(0 33)"><path className="art-line" style={{ strokeWidth: 3 }} d={TOOTH.outer} /><path d={TOOTH.shine} className="art-fill" /></g></g>
        <path className="art-line" d="M206 0L188 62L214 104L184 146L208 196L196 300" clipPath="url(#a-emg-t)" />
        <clipPath id="a-emg-t"><path transform="translate(200 158) scale(1.68) translate(0 33)" d={TOOTH.outer} /></clipPath>
      </g>
      <g transform="translate(13 5) rotate(5 200 250)">
        <g clipPath="url(#a-emg-r)"><path className="art-fill" transform="translate(200 158) scale(1.68) translate(0 33)" d={TOOTH.outer} /></g>
      </g>
      <path className="art-pale" d="M106 66L84 44M88 98L58 90M294 62L318 40M314 96L344 88" />
    </>
  ),
};

export function ServiceArt({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 400 300" className="art" aria-hidden focusable="false">
      {ART[id]}
    </svg>
  );
}
