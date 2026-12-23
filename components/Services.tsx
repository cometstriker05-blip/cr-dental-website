import { services, site } from "@/content/site";
import { Carousel } from "./Carousel";
import { Arrow, Phone } from "./Icons";
import { ServiceArt } from "./ServiceArt";
import { Slot } from "./Slot";

export function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap"><h2>Services</h2></div>
      <Carousel label="Services" className="services-cards">
        {services.map((s) => (
          <li key={s.id} id={s.id} className="service">
            <Slot name={`service-${s.id}`} what={s.name} size="1200 × 900" alt="" sizes="(max-width: 700px) 80vw, 390px" className="service-picture">
              <ServiceArt id={s.id} />
            </Slot>
            <h3>{s.name}</h3>
            <p>{s.line}</p>
            {s.id === "emergency" ? (
              <a href={`tel:${site.phone.tel}`} className="service-link"><Phone /> Call {site.phone.display}</a>
            ) : (
              <a href={`#book-${s.id}`} className="service-link">Ask for a visit <Arrow /><span className="sr-only"> about {s.name.toLowerCase()}</span></a>
            )}
          </li>
        ))}
      </Carousel>
    </section>
  );
}
