import Image from "next/image";
import { doctors, memberships, services, sessions, showEmptySlots, site } from "@/content/site";
import { logo } from "@/lib/media";
import { Clock, Phone, Pin, WhatsApp } from "./Icons";
import { Logo, MarkShapes } from "./Logo";

/** Logos of the associations the doctors belong to, in a row of five. */
export function Memberships() {
  const cells = memberships.map((name, i) => ({ name, src: logo(`member-${i + 1}`) }));
  if (!cells.length && !showEmptySlots) return null;
  return (
    <section className="members" aria-label="Memberships and certificates">
      <ul className="wrap">
        {cells.map((c) => (
          <li key={c.name}>{c.src ? <Image src={c.src} alt={c.name} width={200} height={90} /> : <span>{c.name}</span>}</li>
        ))}
        {!cells.length && Array.from({ length: 5 }, (_, i) => (
          <li key={i} className="member-empty"><p className="slot-note"><strong>Membership logo</strong><code>member-{i + 1}.png</code></p></li>
        ))}
      </ul>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <svg viewBox="-150 -150 300 300" className="footer-mark" aria-hidden focusable="false"><MarkShapes /></svg>
      <div className="wrap footer-row">
        <section>
          <h2>Contact us</h2>
          <address>
            <p><Pin /><span>{site.address.lines.map((l) => <span key={l}>{l}<br /></span>)}</span></p>
            <p><Phone /><a href={`tel:${site.phone.tel}`}>{site.phone.display}</a></p>
            <p><WhatsApp /><a href={`https://wa.me/${site.whatsapp}`}>Message us on WhatsApp</a></p>
            <p><Clock /><span>Monday to Saturday<br />{sessions[0].text}<br />{sessions[1].text}</span></p>
          </address>
        </section>
        <section>
          <h2>Our doctors</h2>
          <ul>{doctors.filter((d) => d !== null).map((d) => <li key={d.name}><a href="#about">{d.name}</a></li>)}</ul>
        </section>
        <section>
          <h2>Quick links</h2>
          <ul>
            <li><a href="#about">About us</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#tour">Take a tour</a></li>
            <li><a href="#appointment">Request an appointment</a></li>
            <li><a href={site.google.directions} target="_blank" rel="noopener">Get directions</a></li>
            <li><a href={site.facebook} target="_blank" rel="noopener">Facebook</a></li>
          </ul>
        </section>
        <section>
          <h2>Services</h2>
          <ul>{services.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.name}</a></li>)}</ul>
        </section>
      </div>
      <div className="wrap footer-end">
        <Logo />
        <p>© {new Date().getFullYear()} CR Dental Care. All rights reserved.</p>
      </div>
    </footer>
  );
}
