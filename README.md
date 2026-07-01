# Opulence Web Solutions — Flagship Website

A premium, futuristic marketing site for **Opulence Web Solutions**, a luxury-first
web design studio. Dark theme, refined gold accents, glassmorphism, an interactive
3D hero, scroll-driven storytelling, and high-end motion design throughout.

> Built to *be* the studio's best portfolio piece — not just describe it.

---

## Tech stack

- **React 18 + Vite 5** — fast dev server, optimized production builds
- **Tailwind CSS 3** — custom gold-on-dark design tokens
- **Framer Motion** — reveals, page/section transitions, micro-interactions
- **React Three Fiber + Drei** — the interactive 3D hero (lazy-loaded)
- **Lenis** — buttery smooth scrolling
- **react-helmet-async** — SEO meta + JSON-LD
- Self-hosted **Cormorant Garamond** + **Inter** via `@fontsource`

## Getting started

Requires **Node.js 18+** (LTS recommended).

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build locally
npm run lint     # lint the source
```

## Project structure

```
src/
├─ main.jsx                 # entry (HelmetProvider + React root)
├─ App.jsx                  # composition of chrome + sections
├─ index.css                # Tailwind layers, fonts, base styles, reduced-motion
├─ data/                    # ← EDIT CONTENT HERE (services, pricing, portfolio,
│                           #   testimonials, faq, process, stats)
├─ lib/                     # brand/contact constants, motion presets, deep-links
├─ hooks/                   # media query, reduced motion, mouse position
└─ components/
   ├─ ui/                   # Button, GlassCard, SectionHeading, Counter, Magnetic…
   ├─ layout/               # Navbar, Footer, Cursor, LoadingScreen, SmoothScroll…
   ├─ three/                # HeroExperience (Canvas) + HeroObject (lazy 3D)
   ├─ sections/             # Hero, Services, Portfolio, Process, WhyUs, Pricing,
   │                        #   Testimonials, Faq, Contact
   └─ seo/                  # Seo.jsx (meta, OG/Twitter, JSON-LD)
```

## Editing content

All copy and data live in **`src/data/`** and **`src/lib/constants.js`** — no need to
touch component code:

- **Business details** (name, tagline, email, phone) → `src/lib/constants.js`
- **Services** → `src/data/services.js`
- **Pricing (INR)** → `src/data/pricing.js`
- **Portfolio case studies** → `src/data/portfolio.js` *(sample content — replace with
  real work; each cover is a CSS gradient, swap for an image path anytime)*
- **Testimonials** → `src/data/testimonials.js` *(sample content — replace with real quotes)*
- **FAQ** → `src/data/faq.js`
- **Process steps** → `src/data/process.js`
- **Stats & "why us" pillars** → `src/data/stats.js`

## Contact form

No backend. The contact form (and pricing CTAs) compose a **mailto:** link with the
details pre-filled, or open **WhatsApp** (`wa.me/918237656460`). Update the address /
number in `src/lib/constants.js`.

## Performance & accessibility

- The 3D hero (three.js) is **code-split and lazy-loaded**, and only renders on
  capable, non-mobile, motion-friendly devices. A CSS orb is shown otherwise.
- **`prefers-reduced-motion`** is respected globally (smooth scroll, 3D auto-motion,
  counters, and heavy transitions all stand down).
- Semantic landmarks, keyboard-navigable nav / accordion / modal, gold focus rings,
  and `aria-*` on interactive widgets.
- SEO: descriptive meta, Open Graph + Twitter cards, canonical, `robots.txt`,
  `sitemap.xml`, and JSON-LD (`Organization`, `Service`, `FAQPage`).

## Deploying

This is a static site — build and host `dist/` anywhere (Vercel, Netlify, Cloudflare
Pages, or any static host):

```bash
npm run build
# then deploy the dist/ folder
```

Set `VITE_SITE_URL` (see `.env.example`) to your production URL so canonical/OG tags
and JSON-LD point to the right domain.
