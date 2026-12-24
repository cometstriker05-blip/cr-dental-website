import { questions } from "@/content/faq";
import { isLive, showEmptySlots, site } from "@/content/site";
import { Chevron, Phone, WhatsApp } from "./Icons";
import { LitSign } from "./Logo";

/** Questions people have before booking. Opening one closes the last. */
export function Faq() {
  const shown = questions.filter((q) => (isLive ? q.a && !q.check : q.a || showEmptySlots));
  if (!shown.length) return null;
  return (
    <section className="faq" id="questions" aria-labelledby="faq-title">
      <div className="wrap faq-row">
        <div className="faq-ask">
          <div className="faq-sign"><LitSign /></div>
          <h2 id="faq-title">Common questions</h2>
          <p>Can’t find yours? Ask us.</p>
          <div className="faq-actions">
            <a href={`tel:${site.phone.tel}`} className="btn"><Phone /> {site.phone.display}</a>
            <a href={`https://wa.me/${site.whatsapp}`} className="btn"><WhatsApp /> Ask on WhatsApp</a>
          </div>
        </div>
        <div className="faq-list">
          {shown.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0}>
              <summary>{item.q}<Chevron /></summary>
              <div className="faq-answer">
                {item.a && <p>{item.a}</p>}
                {item.check && showEmptySlots && <p className="faq-check">{item.check}</p>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
