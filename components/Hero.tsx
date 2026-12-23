import { showEmptySlots, site } from "@/content/site";
import { photo, video } from "@/lib/media";
import { HeroVideo } from "./HeroVideo";
import { Phone } from "./Icons";
import { LitSign } from "./Logo";

/**
 * The full-width video. Until public/media/hero.mp4 arrives, the clinic's own reception
 * stands in for it: the back-lit red sign on its white panel, beside the red wall.
 */
export function Hero() {
  const src = video("hero");
  return (
    <section className="hero" data-film={src ? "" : undefined} id="top">
      {src ? (
        <HeroVideo src={src} phoneSrc={video("hero-phone")} poster={photo("hero-poster")} />
      ) : (
        <div className="room" aria-hidden>
          <div className="room-panel"><LitSign /></div>
          <div className="room-wall" />
        </div>
      )}
      <div className="wrap hero-copy">
        <h1>From your child&rsquo;s first tooth to your parent&rsquo;s new set</h1>
        <p className="hero-slogan">{site.slogan.replace(", ", " | ")}</p>
        <p className="hero-place">Family dental clinic in Alapakkam, Chennai</p>
        <div className="hero-actions">
          <a href="#appointment" className="btn btn-red btn-big">Book a visit</a>
          <a href={`tel:${site.phone.tel}`} className="btn btn-line btn-big"><Phone /> {site.phone.display}</a>
        </div>
      </div>
      {!src && showEmptySlots && (
        <p className="slot-note hero-note"><strong>Hero video</strong><span>1920 × 1080 px</span><code>hero.mp4</code></p>
      )}
    </section>
  );
}
