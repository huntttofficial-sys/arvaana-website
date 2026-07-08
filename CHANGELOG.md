# Changelog

All notable changes to the Arvaana Ventures website.

## [1.0.0] — 2026-07-06

Initial public launch of the Arvaana Ventures corporate website.

### Website

- Seven-page premium corporate site: Home, About, Brands, three individual brand pages (FitBasics, YM Foods, PlanBee), Products, Downloads, Contact, plus a fully branded 404.
- Editorial design system derived from the brand playbook: ivory/cream surfaces, forest greens, Cormorant Garamond display serif with Inter, full-bleed photographic heroes and alternating light/dark section rhythm.
- All content sourced exclusively from the corporate profile and brand documents; content lives as typed data in `src/lib/` with pages rendering from it.

### Brand pages

- Editorial showcase per brand with flagship treatment for FitBasics (bread range, five-flavour instant coffee collection, seven-flavour kombucha, protein-cookies pipeline), YM Foods distribution story, and the PlanBee honey portfolio.
- Portfolio comparison table and investment case on the brands index.

### Motion system

- GSAP 3 + ScrollTrigger orchestration behind a single data-attribute contract (`data-hero`, `data-reveal`, `data-stagger`, `data-parallax`) driven by one client component.
- Lenis smooth scrolling integrated through GSAP's ticker, with an rAF-coalesced re-measure pipeline (route changes, fonts, resizes, content growth) and hardened cleanup.
- Hero intro timelines, one-time scroll reveals, staggered grids, desktop-only scrubbed parallax, sticky header hide/reveal, animated nav underlines, sub-second first-visit veil, page transitions.
- Full `prefers-reduced-motion` support: static, fully visible content with native scrolling.

### Responsive implementation

- Audited and verified 320px → 2560px across every page; no horizontal scrolling anywhere (root-level `overflow-x: clip`).
- Tablet-safe navigation (hamburger through 1023px), fluid stat typography, small-viewport-height hero units for iOS, email wrapping at narrow widths.
- Full-bleed hero imagery re-exported at 2400px for large displays.

### SEO

- Unique titles, descriptions, canonical URLs, Open Graph and Twitter metadata on every route; 1200×630 social preview image.
- `robots.txt`, `sitemap.xml` and a web-app manifest generated from typed route handlers.
- JSON-LD structured data: Organization, WebSite, WebPage/AboutPage/CollectionPage/ContactPage, Brand, BreadcrumbList, and Product item lists.
- Complete favicon package generated from the Arvaana mark (ICO 16/32/48, PNG 32, Apple touch 180, PWA 192/512 + maskable).

### Accessibility

- Semantic landmarks, single-h1 hierarchy with no level skips, alt text on all imagery, labelled controls.
- Skip-to-content link, brand-coloured `:focus-visible` outlines, `aria-current` navigation state, keyboard-reveal of the hidden sticky header, AA contrast corrections on micro-labels.

### Performance

- Fully static output (17 prerendered routes), AVIF/WebP image pipeline with responsive sizes, self-hosted fonts via `next/font`, priority LCP images, aspect-ratio boxes for zero layout shift.
- Three client components total; ~1.3MB total emitted JS/CSS before compression.

### Downloads

- Downloads centre with the corporate profile, FitBasics Instant Coffee and Kombucha PDFs; unavailable documents (brand catalogue, investment deck) render as elegant disabled cards rather than dead links.
