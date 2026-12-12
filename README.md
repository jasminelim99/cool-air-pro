# cool-air-pro

Official website for **CoolAir Pro**: Aircond Cleaning, Repair & Installation Services in Miri, Sarawak, Malaysia.
*Breathe Better. Stay Cool.*

Plain HTML, CSS and JavaScript. There's no framework, no build step and no paid services, and it runs on any static host.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: hero, What We Do, Why Choose CoolAir Pro, How It Works, call to action |
| `services.html` | Aircond Cleaning (incl. Chemical Cleaning), Repair & Troubleshooting, and Installation details |
| `about.html` | About Us: Your Local Aircond Service Team |
| `contact.html` | "Get a Quote on WhatsApp" card, then contact details (phone, WhatsApp, email, service area, hours) |

"Book a Service", "Book Now" and "Enquire Now" open the quote card. "WhatsApp Us" opens WhatsApp straight away (see below).

## Business details and booking

All business details live in **one file: `site/js/config.js`**. The header, footer, contact page and every WhatsApp button read from it.

| Field | Current value |
| --- | --- |
| `contact.phone` | 018-204 4589 |
| `contact.whatsapp` | 60182044589 (international format, digits only) |
| `contact.email` | Shopcjasmine@gmail.com |
| `contact.address` / `serviceArea` | Miri, Sarawak |
| `businessHours` | Monday – Friday: 10:00 AM – 6:00 PM |
| `showSetupBanner` | false |

### Booking: WhatsApp only

There is **no backend or database**, and nothing customers type is saved on the website.

**Quote card (Contact page, `#quote`).** "Book a Service", "Book Now" and "Enquire Now" open it. Service buttons open it with that service already selected (`contact.html?service=cleaning#quote`; keys: `cleaning`, `chemical-cleaning`, `repair`, `installation`). The customer:

1. chooses a service: Aircond Cleaning, Chemical Cleaning, Aircond Repair or Aircond Installation;
2. enters their area;
3. for cleaning and installation, chooses the number of units (1, 2, 3, 4, 5+); for repair, chooses the problem (Not cold, Water leaking, Strange noise, Won't turn on, Bad smell, Other) and can add optional details;
4. can pick a preferred date (optional; today or later, Monday to Friday) and a preferred time (optional; Morning 10am–12pm, Afternoon 12pm–3pm, Evening 3pm–6pm). These are preferences only; the time is confirmed on WhatsApp;
5. taps **Send on WhatsApp**, which opens WhatsApp with a message like:

```
Hi, I'd like a quote for Aircond Cleaning in Miri.
Area: Pujut
Number of units: 2
Preferred date: Mon, 14 Dec 2026
Preferred time: Morning (10am – 12pm)
May I know your availability and pricing?
```

Missing answers are pointed out on the card before WhatsApp opens. The first and last lines of the message are `quoteIntro` and `quoteClosing` in `site/js/config.js`. The answer options are in `site/contact.html`.

**WhatsApp Us** opens WhatsApp straight away with `general`: "Hi, I'd like to enquire about your aircond services in Miri."

No prices are shown on the website; customers ask for pricing in the WhatsApp message.

## Run locally

```bash
cd site
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening the HTML files directly from disk mostly works, but icons load more reliably through a local server.)

## Deploy

Static site with **no build step, no install step and no environment variables**.

Hosted on **Cloudflare Pages** (Free plan). Settings: production branch `main`, Framework preset `None`, Build command empty, Build output directory `/`, Root directory `site`. `site/_headers` adds basic security headers.

Only the `site/` folder is published. This README sits outside it, so it never appears on the website.

After the first deploy, add the live URL so link previews work: make `og:image` an absolute URL, and add `<link rel="canonical">` and a `sitemap.xml`.

## Structure

```
README.md                 # this file (not published)
site/                     # everything published on the website
├── index.html, services.html, about.html, contact.html
├── css/styles.css        # design system: colours, type, components
├── js/config.js          # business details (edit this)
├── js/main.js            # header/footer, contact details, WhatsApp links, quote card
├── _headers              # Cloudflare Pages: security headers
└── assets/
    ├── icons.svg         # icon sprite
    ├── favicon.svg
    └── images/           # CoolAir Pro photos (WebP) + og-image.jpg for social sharing
```

### Brand colours

| Use | Colour |
| --- | --- |
| Primary Navy (headings) | `#17365D` |
| Professional Blue (buttons, icons) | `#2878B5` |
| Soft Ice Blue (soft sections) | `#EAF3FA` |
| Light Background | `#F7FAFC` |
| Dark Text | `#263445` |
| Secondary Text | `#64748B` |
| Light Border | `#DCE7F1` |

## Photos

All website photos come from the CoolAir Pro six-photo collage you supplied. Each panel was cropped out individually (white dividers removed) and saved at its original resolution as WebP in `site/assets/images/`:

| File | Photo | Used in |
| --- | --- | --- |
| `homepage-hero.webp` | Technician inspecting an aircond unit | Homepage hero |
| `general-cleaning.webp` | Technician washing an aircond filter | Aircond Cleaning (home card + Services page) |
| `chemical-cleaning.webp` | Chemical cleaning with a blue cleaning bag | Chemical Cleaning sub-section, Services page |
| `aircond-repair.webp` | Checking internal electrical components with a multimeter | Aircond Repair (home card + Services page) |
| `aircond-installation.webp` | Two technicians installing a wall-mounted unit | Aircond Installation (home card + Services page) |
| `about-technician.webp` | Technician portrait in CoolAir Pro uniform | About Us page |
| `og-image.jpg` | Crop of the hero photo | Social-media link preview |

Each source panel is about 500 × 500 px. Pages crop them to fit each layout using CSS `object-fit` with a focal point per photo (the `.fp-*` classes in `site/css/styles.css`). If you get larger originals of these photos, replace the files with the same names for sharper images on large screens.
