"use client";

import { useEffect, useRef, useState } from "react";
import { services, sessions, site } from "@/content/site";
import { nextOpenDays, type Day } from "@/lib/hours";
import { Check, WhatsApp } from "./Icons";

const digits = (s: string) => s.replace(/\D/g, "").replace(/^(0|91)(?=\d{10}$)/, "");

/**
 * Nothing typed here is sent to or kept on a server: the button opens WhatsApp on the
 * visitor's own phone with the request written out, and they press send.
 */
export function AppointmentForm() {
  const form = useRef<HTMLFormElement>(null);
  const [days, setDays] = useState<Day[]>([]);
  const [service, setService] = useState("");
  const [day, setDay] = useState("");
  const [session, setSession] = useState("");
  const [errors, setErrors] = useState<{ name?: string; mobile?: string }>({});
  const [sent, setSent] = useState<string | null>(null);
  const [typed, setTyped] = useState({ name: "", mobile: "" }); // put back if they return to change something

  useEffect(() => {
    const open = nextOpenDays(6);
    setDays(open);
    setDay(open[0].key);
    setSession(open[0].sessions[0]);
    const choose = () => {
      const id = location.hash.replace("#book-", "");
      if (services.some((s) => s.id === id)) setService(id);
    };
    choose();
    window.addEventListener("hashchange", choose);
    return () => window.removeEventListener("hashchange", choose);
  }, []);

  const picked = days.find((d) => d.key === day);

  function pickDay(d: Day) {
    setDay(d.key);
    if (!d.sessions.includes(session)) setSession(d.sessions[0]);
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const mobile = digits(String(data.get("mobile") ?? ""));
    const wrong = {
      name: name ? undefined : "Please tell us your name.",
      mobile: /^[6-9]\d{9}$/.test(mobile) ? undefined : "Please enter a 10-digit mobile number.",
    };
    setErrors(wrong);
    if (wrong.name || wrong.mobile) {
      form.current?.querySelector<HTMLInputElement>(wrong.name ? "#f-name" : "#f-mobile")?.focus();
      return;
    }
    const s = sessions.find((x) => x.id === session);
    const text = [
      "Hello CR Dental Care, I'd like to book a visit.",
      "",
      `Name: ${name}`,
      `Mobile: ${mobile}`,
      `For: ${services.find((x) => x.id === service)?.name ?? "Not sure yet"}`,
      picked && s ? `When: ${picked.full}, ${s.label.toLowerCase()} (${s.text})` : "",
    ].filter((l, i) => l || i === 1).join("\n");
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
    setTyped({ name, mobile });
    setSent(url);
  }

  if (sent)
    return (
      <div className="form-done" role="status" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
        <span className="form-tick"><Check /></span>
        <p><strong>Your request is ready in WhatsApp.</strong> Press send there and we&rsquo;ll reply to confirm the time.</p>
        <p>Didn&rsquo;t open? <a href={sent} target="_blank" rel="noopener">Open WhatsApp again</a>, or call us on <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>.</p>
        <button type="button" className="btn btn-line" onClick={() => setSent(null)}>Change something</button>
      </div>
    );

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" defaultValue={typed.name} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
        {errors.name && <p id="e-name" className="field-error">{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor="f-mobile">Mobile number</label>
        <input id="f-mobile" name="mobile" defaultValue={typed.mobile} type="tel" inputMode="tel" autoComplete="tel-national" aria-invalid={!!errors.mobile} aria-describedby={errors.mobile ? "e-mobile" : undefined} />
        {errors.mobile && <p id="e-mobile" className="field-error">{errors.mobile}</p>}
      </div>
      <div className="field field-wide">
        <label htmlFor="f-service">What do you need?</label>
        <select id="f-service" value={service} onChange={(e) => setService(e.target.value)}>
          <option value="">Not sure yet, I&rsquo;d like advice</option>
          {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>

      <fieldset className="field field-wide">
        <legend>Which day suits you?</legend>
        <div className="choices choices-days">
          {!days.length && Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="choice choice-wait" aria-hidden><span><strong>&nbsp;</strong>&nbsp;</span></span>
          ))}
          {days.map((d) => (
            <label key={d.key} className="choice">
              <input type="radio" name="day" value={d.key} checked={day === d.key} onChange={() => pickDay(d)} />
              <span><strong>{d.label}</strong>{d.date}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="field field-wide">
        <legend>Morning or evening?</legend>
        <div className="choices">
          {sessions.map((s) => (
            <label key={s.id} className="choice">
              <input
                type="radio" name="session" value={s.id} checked={session === s.id} onChange={() => setSession(s.id)}
                disabled={!!picked && !picked.sessions.includes(s.id)}
              />
              <span><strong>{s.label}</strong>{s.text}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field-wide form-send">
        <button className="btn btn-red btn-big"><WhatsApp /> Continue in WhatsApp</button>
        <p>Opens WhatsApp with your request written out. You press send, and we reply to confirm the time.</p>
      </div>
    </form>
  );
}
