import { About } from "@/components/About";
import { Appointment } from "@/components/Appointment";
import { ContactBar } from "@/components/ContactBar";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { Tour } from "@/components/Tour";
import { closedDays, doctors, services, sessions, site } from "@/content/site";

// Built once: the photos in public/media are looked up while building, not on each visit.
export const dynamic = "force-static";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const time = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** The same facts in the form search engines read, so the address, phone and hours show up in results. */
const business = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${site.url}/#clinic`,
  name: site.name,
  url: site.url,
  telephone: site.phone.tel,
  image: `${site.url}/opengraph-image.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postcode,
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.address.lat, longitude: site.address.lng },
  hasMap: site.google.listing,
  openingHoursSpecification: sessions.map((s) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: DAYS.filter((_, i) => !closedDays.includes(i)),
    opens: time(s.from),
    closes: time(s.to),
  })),
  slogan: site.slogan,
  foundingDate: String(site.founded),
  employee: doctors.filter((d) => d !== null).map((d) => ({ "@type": "Person", name: d.name, jobTitle: d.role, honorificSuffix: d.quals })),
  availableService: services.map((s) => ({ "@type": "MedicalProcedure", name: s.name })),
};

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to the main content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Testimonials />
        <Services />
        <Tour />
        <Appointment />
        <Faq />
      </main>
      <Footer />
      <ContactBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} />
    </>
  );
}
