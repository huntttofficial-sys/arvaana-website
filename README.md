# Arvaana Ventures — Corporate Website

Premium multipage corporate website for **Arvaana Ventures Private Limited** — a house of purpose-led consumer brands across health foods, everyday FMCG and premium natural products.

Version 1.0.0 · Production-ready · Fully static

---

## Technology stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Motion | GSAP 3 + ScrollTrigger, Lenis smooth scrolling |
| Fonts | Cormorant Garamond (display serif) + Inter (body/UI) via `next/font` |
| Images | `next/image` with AVIF/WebP output |
| Output | 17 fully static prerendered routes (SSG) |

## Folder structure

```
arvaana-website/
├── public/
│   ├── downloads/          # PDF deliverables (corporate profile, brand decks)
│   ├── icons/              # PWA icons (192, 512, 512-maskable)
│   ├── images/             # Optimised imagery: breads/, coffee/, kombucha/, lifestyle/
│   ├── logos/              # Arvaana, FitBasics, YM Foods, PlanBee logos
│   └── og.jpg              # Social preview image (1200×630)
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout: fonts, metadata defaults, JSON-LD, skip link
│   │   ├── page.tsx        # Home
│   │   ├── about/ brands/ brands/[slug]/ products/ downloads/ contact/
│   │   ├── not-found.tsx   # Branded 404
│   │   ├── robots.ts sitemap.ts manifest.ts
│   │   ├── favicon.ico icon.png apple-icon.png
│   │   └── globals.css     # Design tokens, focus states, editorial utilities
│   ├── components/
│   │   ├── Header/Footer, Button, Container, PageHero, CTABand,
│   │   ├── SectionHeading, ProductCard, DownloadCard, JsonLd
│   │   └── motion/         # MotionRoot (GSAP+Lenis engine), IntroVeil
│   └── lib/
│       ├── site.ts         # Site constants: URL, contact info, navigation
│       ├── brands.ts       # Brand data (single source of truth)
│       ├── products.ts     # Product groups and items
│       ├── downloads.ts    # Downloadable resources
│       └── schema.ts       # JSON-LD structured-data builders
├── DEPLOYMENT.md           # Hostinger deployment + maintenance guide
└── CHANGELOG.md
```

## Installation

Requires **Node.js ≥ 20.9** (LTS).

```bash
npm install
```

## Development

```bash
npm run dev        # dev server at http://localhost:3000
```

## Production build

```bash
npm run build      # static production build
npm start          # serve the production build
```

## Available scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (all routes prerendered) |
| `npm start` | Production server |
| `npm run lint` | ESLint |

## Architecture overview

- **Content lives in `src/lib/`** as typed data. Pages are Server Components that render from this data — copy, products and brands are edited there, never in page markup.
- **Motion is a single opt-in layer** ([src/components/motion/MotionRoot.tsx](src/components/motion/MotionRoot.tsx)). Server components request animation with data attributes — `data-hero`, `data-reveal="up|left|right|fade"`, `data-stagger`, `data-parallax` — and one client component wires GSAP timelines, ScrollTriggers and Lenis. Everything respects `prefers-reduced-motion` and is torn down per route.
- **Only three client components** exist: `Header`, `MotionRoot`, `IntroVeil`. Everything else renders on the server.
- **SEO** is centralised: per-page `metadata` exports with canonicals and Open Graph, JSON-LD builders in [src/lib/schema.ts](src/lib/schema.ts), plus `robots.ts`, `sitemap.ts` and `manifest.ts` route handlers.

## Brand structure

| Brand | Segment | Route |
|---|---|---|
| FitBasics | Health & Nutrition (breads, coffee, kombucha, protein cookies) | `/brands/fitbasics` |
| YM Foods | Mass-market FMCG (cookies, cakes, chocolates, snacks) | `/brands/ym-foods` |
| PlanBee | Premium natural honey | `/brands/planbee` |

Adding or editing a brand is a data change in [src/lib/brands.ts](src/lib/brands.ts) — the brand index, detail page, sitemap, navigation footer and structured data all derive from it. See DEPLOYMENT.md for step-by-step maintenance recipes.

## Asset locations

| Asset | Location | Notes |
|---|---|---|
| Logos | `public/logos/` | Referenced from `src/lib/brands.ts` + Header/Footer |
| Product imagery | `public/images/{breads,coffee,kombucha,lifestyle}/` | Keep ≤ 2400px on the long edge |
| PDFs | `public/downloads/` | Wired in `src/lib/downloads.ts` |
| Favicons | `src/app/` (favicon.ico, icon.png, apple-icon.png) + `public/icons/` | |
| Social preview | `public/og.jpg` | 1200×630 |

Design system: ivory/cream surfaces, forest `#16392A` / deep `#0E241A`, bone `#EFEBDF`, sage `#8FA88C`. Content policy: only material from the corporate profile and brand documents; manufacturing partners are intentionally not mentioned on the public site.
