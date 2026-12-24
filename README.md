# CR Dental Care website

The clinic's public website. Next.js, static, no database, nothing stored about visitors.

    npm install
    npm run dev      # http://localhost:3300
    npm run build

## Changing what it says

Every fact (phone, address, hours, doctors, services, holidays) is in `content/site.ts`,
with a note of where it came from. Items marked TO CONFIRM still need the clinic's word.

The common questions are in `content/faq.ts`. A question with a `check` note still needs the clinic's
word; delete the note once they agree. Questions with a `check` note never show when `SITE_LIVE=yes`.

## Adding photos and video

Drop files into `public/media` with these names and they appear in place. JPG, PNG, WebP or AVIF all work.

| File | What it is | Size (px) |
| --- | --- | --- |
| `hero.mp4` | Video at the top of the page | 1920 × 1080, 8 to 12 s, no sound, under 4 MB |
| `hero-poster.jpg` | First frame of the video, shown while it loads | 1920 × 1080 |
| `hero-phone.mp4` | Optional lighter copy for phones, square | 720 × 720, under 1.5 MB |
| `dr-vijai.jpg` | Dr. C. Vijai Krishnan, head and shoulders, centred | 800 × 800 |
| `dr-keerthana.jpg` | Dr. Keerthana, same framing | 800 × 800 |
| `clinic-front.jpg` | The clinic from the street, sign lit; main subject right of centre | 2400 × 1050 |
| `treatment-room.jpg` | A dentist with a patient, or the treatment room; upright | 1400 × 1600 |
| `service-implants.jpg`, `service-root-canal.jpg`, … | Optional; replaces that service's drawing | 1200 × 900 |

## Settings

| Variable | Effect |
| --- | --- |
| `SITE_LIVE=yes` | Lets search engines in. Set it only on crdentalcare.in. |
| `NEXT_PUBLIC_EMPTY_SLOTS=off` | Hides the labels on places still waiting for a photo. |

Fonts: Anek Latin (Ek Type) and Hind Madurai (Indian Type Foundry), both under the SIL Open Font License in `app/fonts`.
