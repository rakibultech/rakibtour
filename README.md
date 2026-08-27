# 🌏 RakibTour

A modern, responsive front-end for a Bangladesh-based travel agency — tour packages, visa services, and flight search, built as a portfolio project to demonstrate real-world React/Router patterns beyond a to-do-app level demo.

**Live demo:** _add your deployed URL here (e.g. Vercel/Netlify) once published_

---

## Why this project

Most beginner React portfolios stop at a single page of cards. RakibTour goes a step further and models an actual multi-service product: several distinct content types (tours, visas, flights), a real user journey from browsing to a (frontend-only) booking confirmation, and the kind of small-but-real details — deterministic pricing, page-specific SEO metadata, a working mobile nav, a 404 page — that separate a finished product from a tutorial exercise.

## Features

- **Tour packages** — browsable grid, detail page with highlights, pricing, and a booking CTA.
- **Visa services** — country-specific visa pages with processing time, required documents, and a 4-step process overview.
- **Flight search** — a search form that passes state through to a results page filtered by route.
- **Frontend booking flow** — select date/travelers → traveler details form (validated) → review → confirmation, for tours and visas, reusing one shared flow rather than three separate systems.
- **Responsive navigation** — collapses into a mobile hamburger menu below the `md` breakpoint.
- **Client-side routing** with React Router, including a proper 404 page for unmatched routes.
- **Per-page document titles & meta descriptions** for basic SEO, plus `robots.txt` and `sitemap.xml`.
- **WhatsApp / call / email quick-contact** shortcuts on the Contact page.

## Tech stack

- **React 19** + **React Router 7** — component structure and client-side routing.
- **Vite** — dev server and production build.
- **Tailwind CSS** — utility-first styling (kept consistent site-wide; no CSS-in-JS or inline styles).
- **react-icons** — for the mobile menu icon.
- Plain JS data modules (`src/data/*.js`) standing in for a backend — no API, no database. This is intentionally a frontend-only project.

## Key frontend/UX decisions

- **One source of truth per data type.** Tour pricing, for example, lives only in `src/data/toursData.js` as a plain number and is formatted for display with a single `formatBDT()` helper — no duplicated/conflicting price data across pages.
- **No premature abstraction.** State is passed between routes via React Router's `navigate(path, { state })`, the same pattern the flight search → results flow already used — no Context/Redux introduced just to pass a few fields along a linear flow.
- **Booking is explicitly a frontend demo.** There's no payment gateway, authentication, database, or real persistence — the confirmation screen makes this clear. The goal is to demonstrate forms, validation, conditional UI, and multi-step state, not to fake a production backend.
- **Design consistency over novelty.** Every detail page shares the same visual language (Tailwind utility patterns, the same orange/blue palette, the same card/hero conventions) rather than each page reinventing its own look.

## Running locally

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

Other scripts:

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run lint      # ESLint
```

## Project structure

```
src/
  components/     # Shared UI (Navbar, Footer, ScrollToTop, home-page sections)
  pages/          # One component per route
  data/           # Static "content" data (tours, visas, flights, home page copy)
  hooks/          # Small reusable hooks (e.g. per-page document title)
  utils/          # Formatting helpers (pricing, WhatsApp deep link)
```

## Future improvements

- Replace hotlinked Unsplash imagery with owned/licensed, optimized images.
- Add a lightweight day-by-day itinerary per tour once that content exists.
- Real backend integration (availability, payments, auth) if this ever became a production product rather than a portfolio piece.
- Automated image optimization (`srcset`/WebP) and an error boundary around the route tree.

---

Designed and developed by Rakib.
