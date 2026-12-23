import Image from "next/image";
import { reviews, type Review } from "@/content/reviews";
import { site } from "@/content/site";
import { photo } from "@/lib/media";
import { Carousel } from "./Carousel";
import { Google, Star } from "./Icons";
import { RING } from "./logo-paths";
import { ReviewText } from "./ReviewText";

const Stars = ({ n }: { n: number }) => (
  <span className="stars" role="img" aria-label={`${n} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => <span key={i} data-off={i + 0.5 > n ? "" : undefined}><Star /></span>)}
  </span>
);

/** Google rating on the left, patients' own words on the right. */
export function Testimonials() {
  const { rating, reviews: count, writeReview } = site.google;
  return (
    <section className="testimonials" id="testimonials">
      <div className="wrap testimonials-row">
        <div className="rating">
          <h2>Rated by our patients</h2>
          <p className="rating-score"><strong>{rating}</strong><Stars n={rating} /></p>
          <p className="rating-count">{count} reviews on Google</p>
          <a href={writeReview} target="_blank" rel="noopener" className="rating-write"><Google /> Write a review<span className="sr-only"> on Google</span></a>
        </div>
        {reviews.length > 0 && (
          <Carousel label="Reviews" className="reviews">
            {reviews.map((r) => <Card key={r.name} review={r} />)}
          </Carousel>
        )}
      </div>
    </section>
  );
}

function Card({ review: r }: { review: Review }) {
  const face = photo(`review-${r.name.toLowerCase().replace(/[^a-z]+/g, "-")}`);
  return (
    <li className="review">
      <div className="review-by">
        <span className="review-face" aria-hidden>
          {face ? <Image src={face} alt="" width={43} height={43} unoptimized loading="eager" fetchPriority="low" /> : <b>{r.name[0].toUpperCase()}</b>}
          <svg viewBox="-150 -150 300 300" focusable="false">
            {RING.thick.map((d) => <path key={d} d={d} strokeWidth="17" />)}
            {RING.thin.map((d) => <path key={d} d={d} strokeWidth="7" />)}
          </svg>
        </span>
        <p><strong>{r.name}</strong><span>{r.when}</span></p>
      </div>
      <div className="review-proof">
        <Stars n={r.stars} />
        {r.link ? (
          <a href={r.link} target="_blank" rel="noopener" className="review-source" aria-label={`${r.name}’s review on Google`}><Google /></a>
        ) : (
          <span className="review-source"><Google /><span className="sr-only">Posted on Google</span></span>
        )}
      </div>
      <ReviewText name={r.name} link={r.link}>{r.text}</ReviewText>
    </li>
  );
}
