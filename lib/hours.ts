import { closedDates, closedDays, sessions } from "@/content/site";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const key = (d: Date) => d.toISOString().slice(0, 10);
const shut = (d: Date) => closedDays.includes(d.getUTCDay()) || closedDates.includes(key(d));
const later = (d: Date, days: number) => new Date(d.getTime() + days * 86_400_000);

/** The clinic's clock, whatever time zone the visitor's phone is set to. */
export function clinicNow(at: Date = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(at).map((x) => [x.type, x.value]),
  );
  const date = new Date(Date.UTC(+p.year, +p.month - 1, +p.day)); // midnight, used only for its calendar day
  return { date, minutes: +p.hour * 60 + +p.minute };
}

function clock(minutes: number) {
  const h = Math.floor(minutes / 60), m = minutes % 60;
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
}

/** "Open now, until 1 pm" / "Closed, opens at 5 pm" / "Closed, opens Monday at 10 am" */
export function openStatus(at?: Date): { open: boolean; text: string } {
  const { date, minutes } = clinicNow(at);
  if (!shut(date)) {
    const now = sessions.find((s) => minutes >= s.from && minutes < s.to);
    if (now) return { open: true, text: `Open now, until ${clock(now.to)}` };
    const next = sessions.find((s) => minutes < s.from);
    if (next) return { open: false, text: `Closed now, opens at ${clock(next.from)}` };
  }
  let ahead = 1;
  while (shut(later(date, ahead)) && ahead < 30) ahead++;
  const day = ahead === 1 ? "tomorrow" : DAYS[later(date, ahead).getUTCDay()];
  return { open: false, text: `Closed now, opens ${day} at ${clock(sessions[0].from)}` };
}

export type Day = { key: string; label: string; date: string; full: string; sessions: string[] };

/** The next days the clinic is open, with the sessions that can still be asked for. */
export function nextOpenDays(count: number, at?: Date): Day[] {
  const now = clinicNow(at);
  const days: Day[] = [];
  for (let i = 0; days.length < count && i < 30; i++) {
    const d = later(now.date, i);
    if (shut(d)) continue;
    const left = sessions.filter((s) => i > 0 || now.minutes < s.to - 30).map((s) => s.id as string);
    if (!left.length) continue;
    const short = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-IN", { ...o, timeZone: "UTC" });
    days.push({
      key: key(d),
      label: i === 0 ? "Today" : i === 1 ? "Tomorrow" : short({ weekday: "long" }),
      date: short({ day: "numeric", month: "short" }),
      full: short({ weekday: "long", day: "numeric", month: "long" }),
      sessions: left,
    });
  }
  return days;
}
