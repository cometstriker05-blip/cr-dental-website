import { doctors, experience, showEmptySlots, site, type Doctor } from "@/content/site";
import { MarkShapes } from "./Logo";
import { RING } from "./logo-paths";
import { Slot } from "./Slot";

/** The coloured band under the video: who we are on the left, the doctors on the right. */
export function About() {
  const shown = doctors.filter((d) => d || showEmptySlots);
  return (
    <section className="about" id="about">
      <div className="wrap about-row">
        <div className="about-words">
          <h2 className="sr-only">About us</h2>
          <p>
            CR Dental Care, established in {site.founded}, is a multispeciality dental clinic in Alapakkam, Chennai. With a
            commitment to quality care, modern dentistry and patient comfort, we strive to bring healthy, confident smiles
            to every generation of your family.
          </p>
          <div className="about-years">
            <svg viewBox="-150 -150 300 300" aria-hidden focusable="false"><MarkShapes /></svg>
            <p><strong>{experience.years}</strong> {experience.line}</p>
          </div>
        </div>
        <ul className="about-doctors" data-count={shown.length}>
          {shown.map((d, i) => <li key={d?.name ?? i}><Portrait doctor={d} /></li>)}
        </ul>
      </div>
    </section>
  );
}

function Portrait({ doctor }: { doctor: Doctor | null }) {
  return (
    <figure className="portrait">
      <div className="portrait-frame">
        <Slot
          name={doctor?.photo ?? "doctor-2"} what={doctor ? "Portrait photo" : "Second doctor"} size="800 × 800"
          alt={doctor ? `${doctor.name}, ${doctor.role.toLowerCase()}` : ""} sizes="(max-width: 700px) 45vw, 260px"
        />
        <svg viewBox="-150 -150 300 300" aria-hidden focusable="false" className="portrait-ring">
          {RING.thick.map((d) => <path key={d} d={d} strokeWidth="11.6" pathLength={1} />)}
          {RING.thin.map((d) => <path key={d} d={d} strokeWidth="4.5" pathLength={1} />)}
        </svg>
      </div>
      <figcaption>
        {doctor ? (
          <><strong>{doctor.name}</strong><span>{doctor.quals}</span><span>{doctor.role}</span></>
        ) : (
          <strong className="to-fill">Name and degree</strong>
        )}
      </figcaption>
    </figure>
  );
}
