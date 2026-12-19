# Mysuru Holidays Travels website

Multi-page marketing site for Mysuru Holidays Travels: Bangalore airport
pickup/drop, Bangalore and Mysore local packages, Bangalore-to-Bangalore tour
packages — only the five client places: Rameshwaram-Dhanushkodi, Lepakshi,
Murudeshwara-Yana-Jog Falls-Mirjan Fort, Hampi and Chitradurga — vehicle
hire, FAQ and a WhatsApp enquiry form.

## Stack

Vite + React + TypeScript + Tailwind CSS. Every route is pre-rendered to
static HTML at build time (`scripts/prerender.mjs`), with per-route title,
description, canonical, Open Graph tags, sitemap, robots.txt and JSON-LD
(LocalBusiness/TaxiService, breadcrumbs, FAQ).

## Commands

```sh
npm install
npm run dev        # local development
npm run build      # typecheck + client build + SSR build + prerender
npm run typecheck
```

## Content rules

- Only client-confirmed prices are published. Toll and parking are separate
  where stated; driver bata is separate on multi-day hire.
- Every call/WhatsApp CTA uses +91 99029 97007.
- Package photos are client-supplied images stored as base64 in
  `.assets-b64/` and decoded into `public/images/client/` at build time.
- The client logo was cropped from the supplied JPG. `public/logo.svg` and
  `public/favicon.svg` wrap the cropped JPEG so the files stay text and push
  through tooling that cannot carry binaries; `public/logo.jpg` is the same
  cropped artwork.
- Canonical/sitemap URLs point at https://mysuru-holidays-travels.vercel.app.
  If the production domain changes, update `SITE_URL` in `src/data.ts` and
  `public/robots.txt`, then rebuild.
