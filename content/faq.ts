import { sessions } from "./site";

export type Question = {
  q: string;
  /** Left out until the clinic tells us; we don't guess fees or payment methods. */
  a?: string;
  /** What the clinic still has to tell us or agree to. Delete it once they have. */
  check?: string;
};

export const questions: Question[] = [
  {
    q: "Do I need an appointment, or can I walk in?",
    a: "It’s best to book, so you don’t have to wait. Send the form above or call us, and we’ll confirm a time.",
    check: "Clinic to confirm: are walk-ins seen too?",
  },
  {
    q: "Are you open on Sundays?",
    a: `No, we’re closed on Sundays. We’re open Monday to Saturday, ${sessions[0].text} and ${sessions[1].text}.`,
  },
  {
    q: "How much does a check-up cost?",
    check: "Clinic to tell us: the consultation fee, and whether it includes an X-ray.",
  },
  {
    q: "Does a root canal hurt?",
    a: "We numb the tooth first, so most people feel some pressure but not pain. The tooth can be sore for a few days afterwards, and we’ll tell you what to take for that.",
    check: "Dr. Vijai to check this answer.",
  },
  {
    q: "How long does a dental implant take?",
    a: "Usually three to six months from start to finish. After the implant is placed, the bone needs time to heal around it before the final tooth goes on. We’ll give you a timeline once we’ve examined you.",
    check: "Dr. Vijai to check this answer.",
  },
  {
    q: "Can I pay by UPI or card, or in instalments?",
    check: "Clinic to tell us: which payments they take, and whether they offer instalments.",
  },
];
