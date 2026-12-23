/**
 * Every fact on the website lives here, with where it came from (checked 23 Dec 2026).
 * Anything we don't know is left out and shows as an empty slot, never a guess.
 *
 *   [google]  the clinic's Google Business listing
 *   [booking] Dr. Vijai Krishnan's booking page, linked from that listing (drvijaikrishnan.drxpro.in)
 *   [old]     the previous website (github.com/Abishekkishore-byte/cr-dental-care)
 */

export const site = {
  name: "CR Dental Care",
  slogan: "Your Smile, Our Passion", // the clinic's own, from their banner
  founded: 2008, // confirmed 24 Dec 2026
  url: "https://crdentalcare.in", // [google] the clinic's own domain, "coming soon" today
  title: "CR Dental Care | Dental clinic in Alapakkam, Chennai",
  description:
    "Family dental clinic on 1st Main Road, Astalakshmi Nagar, Alapakkam. Implants, crowns, dentures, root canals, braces and children's dentistry, led by prosthodontist Dr. C. Vijai Krishnan.",

  phone: { display: "98416 30787", tel: "+919841630787" }, // [google] and [booking]; [old] has 044-4862 5553
  whatsapp: "919087625553", // [old], and WhatsApp itself names this account "CR DENTAL CARE"

  address: {
    lines: ["#9, Plot No. 100, 1st Main Road", "Astalakshmi Nagar, Alapakkam", "Chennai 600116"], // [google], plot from [old]
    street: "#9, Plot No. 100, 1st Main Road, Astalakshmi Nagar",
    locality: "Alapakkam, Chennai",
    region: "Tamil Nadu",
    postcode: "600116",
    lat: 13.0457363,
    lng: 80.1701125,
  },
  google: {
    listing: "https://www.google.com/maps?cid=887095182544642503",
    directions: "https://www.google.com/maps/dir/?api=1&destination=CR+Dental+Care+Alapakkam&destination_place_id=ChIJxUA2mDxhUjoRx6GIVV6YTww",
    writeReview: "https://search.google.com/local/writereview?placeid=ChIJxUA2mDxhUjoRx6GIVV6YTww",
    rating: 4.9, // [google]
    reviews: 177, // [google]
  },
  facebook: "https://www.facebook.com/crdentalcare.in",
} as const;

/** Clinic sessions in minutes after midnight, the same every open day. [google] */
export const sessions = [
  { id: "morning", label: "Morning", from: 10 * 60, to: 13 * 60, text: "10 am to 1 pm" },
  { id: "evening", label: "Evening", from: 17 * 60, to: 21 * 60 + 30, text: "5 pm to 9:30 pm" },
] as const;
export const closedDays: readonly number[] = [0]; // Sunday
/** Holidays, such as "2027-01-15". The site then says "closed" and doesn't offer that day. */
export const closedDates: readonly string[] = [];

export type Doctor = { name: string; quals: string; role: string; photo: string };

/** One per portrait. `null` keeps an empty place for a doctor we haven't been told about. */
export const doctors: (Doctor | null)[] = [
  {
    name: "Dr. C. Vijai Krishnan",
    quals: "BDS, MDS", // [booking]
    role: "Prosthodontist and implantologist", // [booking]
    photo: "dr-vijai",
  },
  null, // TO CONFIRM: patients mention a Dr. Keerthana; directories list Dr. C. Gokula Krishnan
];

export const experience = { years: "18+ Years", line: "of Caring for Smiles" }; // since 2008: raise it by one each year

export type Service = { id: string; name: string; line: string };

/** [old], in the order patients ask for them. */
export const services: Service[] = [
  { id: "implants", name: "Dental implants", line: "A fixed tooth on a titanium root, for one gap or several." },
  { id: "root-canal", name: "Root canal treatment", line: "Clears the infection and keeps your own tooth." },
  { id: "crowns", name: "Crowns, bridges and dentures", line: "Covers a worn tooth, fills a gap or replaces a full set." },
  { id: "braces", name: "Braces and aligners", line: "Straightens teeth and corrects the bite, for teens and adults." },
  { id: "children", name: "Children’s dentistry", line: "First check-ups, fillings and good habits, at a child’s pace." },
  { id: "cleaning", name: "Check-up and cleaning", line: "An examination, scaling and polishing, so small problems stay small." },
  { id: "whitening", name: "Teeth whitening", line: "Lifts stains, once we’ve checked your teeth are ready for it." },
  { id: "emergency", name: "Emergency care", line: "Sudden pain, swelling or a broken tooth. Call before you come." },
];

/** Names of the clinic's memberships or certificates; the logo file is `member-1`, `member-2`… */
export const memberships: string[] = [];

/** While we're filling the site in, empty slots say what belongs there. Off = they disappear. */
export const showEmptySlots = process.env.NEXT_PUBLIC_EMPTY_SLOTS !== "off";

/** Set SITE_LIVE=yes on the real domain only; until then search engines are asked to stay away. */
export const isLive = process.env.SITE_LIVE === "yes";
