import { sessions, site } from "@/content/site";
import { Arrow, Clock, Pin } from "./Icons";
import { Slot } from "./Slot";

/** The clinic from the street, edge to edge, with how to find it. */
export function Tour() {
  return (
    <section className="tour" id="tour" aria-labelledby="tour-title">
      <Slot
        name="clinic-front" what="The clinic from the street, with the sign lit" size="2400 × 1050"
        alt="The front of CR Dental Care on 1st Main Road, Astalakshmi Nagar" sizes="100vw" className="tour-picture"
      />
      <div className="wrap">
        <div className="tour-card">
          <h2 id="tour-title">Find us in Alapakkam</h2>
          <address><Pin /><span>{site.address.lines.map((l) => <span key={l}>{l}<br /></span>)}</span></address>
          <div className="tour-hours">
            <Clock />
            <dl>
              <dt>Monday to Saturday</dt>
              {sessions.map((s) => <dd key={s.id}>{s.text}</dd>)}
              <dt>Sunday</dt>
              <dd>Closed</dd>
            </dl>
          </div>
          <a href={site.google.directions} target="_blank" rel="noopener" className="btn btn-red">Get directions <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
