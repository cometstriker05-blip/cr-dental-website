"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Phone, WhatsApp } from "./Icons";

const wa = `https://wa.me/${site.whatsapp}`;

/**
 * Always within reach: WhatsApp in the corner on computers, and on phones a bar with the three
 * ways to get in touch. The bar waits until the same buttons in the hero have scrolled away.
 */
export function ContactBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const buttons = document.querySelector(".hero-actions");
    if (!buttons) return setShow(true);
    const seen = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { rootMargin: "-68px 0px 0px" });
    seen.observe(buttons);
    return () => seen.disconnect();
  }, []);

  return (
    <>
      <aside aria-label="WhatsApp">
        <a href={wa} target="_blank" rel="noopener" className="wa-corner"><WhatsApp /><span>WhatsApp us</span></a>
      </aside>
      <nav className="contact-bar" aria-label="Get in touch" data-show={show ? "" : undefined}>
        <a href={`tel:${site.phone.tel}`}><Phone /> Call</a>
        <a href={wa} target="_blank" rel="noopener"><WhatsApp /> WhatsApp</a>
        <a href="#appointment">Book a visit</a>
      </nav>
    </>
  );
}
