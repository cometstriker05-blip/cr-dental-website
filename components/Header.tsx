"use client";

import { useEffect, useRef, useState } from "react";
import { services, site } from "@/content/site";
import { Chevron, Phone, WhatsApp } from "./Icons";
import { Logo } from "./Logo";
import { OpenStatus } from "./OpenStatus";

const NAV = [
  { href: "#about", label: "About us" },
  { href: "#services", label: "Services", menu: true },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#tour", label: "Take a tour" },
  { href: "#contact", label: "Contact us" },
];

export function Header() {
  const [stuck, setStuck] = useState(false);
  const [chosen, setChosen] = useState(false); // hides the services menu after a choice, until the pointer or focus comes back
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => menu.current?.close();

  return (
    <header className="header" data-stuck={stuck ? "" : undefined}>
      <div className="wrap header-row">
        <a href="#top" className="header-logo"><Logo /></a>

        <nav aria-label="Main" className="header-nav">
          <ul>
            {NAV.map((n) => (
              <li
                key={n.href} className={n.menu ? "has-menu" : undefined} data-chosen={n.menu && chosen ? "" : undefined}
                onMouseLeave={() => setChosen(false)} onFocus={() => setChosen(false)}
              >
                <a href={n.href}>{n.label}{n.menu && <Chevron />}</a>
                {n.menu && (
                  <ul className="header-menu">
                    {services.map((s) => (
                      <li key={s.id}><a href={`#${s.id}`} onClick={(e) => { e.currentTarget.blur(); setChosen(true); }}>{s.name}</a></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <a href={`tel:${site.phone.tel}`} className="header-phone"><Phone /><span>{site.phone.display}</span></a>
        <a href="#appointment" className="btn btn-red header-book">Book a visit</a>

        <button type="button" className="header-open" onClick={() => menu.current?.showModal()} aria-label="Open the menu">
          <span /><span /><span />
        </button>
      </div>

      <dialog ref={menu} className="sheet" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="sheet-body">
          <div className="sheet-head">
            <Logo />
            <button type="button" onClick={close} className="sheet-close" aria-label="Close the menu"><span /><span /></button>
          </div>
          <nav aria-label="Menu">
            <ul>{NAV.map((n) => <li key={n.href}><a href={n.href} onClick={close}>{n.label}</a></li>)}</ul>
          </nav>
          <div className="sheet-foot">
            <OpenStatus />
            <a href="#appointment" onClick={close} className="btn btn-red">Book a visit</a>
            <a href={`tel:${site.phone.tel}`} className="btn btn-line"><Phone /> Call {site.phone.display}</a>
            <a href={`https://wa.me/${site.whatsapp}`} className="btn btn-line"><WhatsApp /> WhatsApp us</a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
