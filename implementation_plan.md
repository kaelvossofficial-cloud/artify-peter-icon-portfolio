# Implementation Plan: Artify Peter (`@artify_peter`) Portfolio & Conversion Site

## Architecture & File Tree

- `next.config.ts` — Static image compatibility (`images: { unoptimized: true }`), Next.js App Router config.
- `src/app/layout.tsx` — Root layout loading Google Fonts (`Archivo`, `Instrument_Serif`, `Plus_Jakarta_Sans`, `IBM_Plex_Mono`), SEO & Open Graph metadata, smooth skip link.
- `src/app/globals.css` — Tailwind CSS v4 + `@theme inline` font/color tokens (`--paper: #F6F4EE`, `--surface: #ECE9E0`, `--ink: #111318`, `--accent: #D94426`, `--obsidian: #0E1117`, `--clay: #E5DDD0`), Atrium-inspired counter-scroll keyframes (`colUp`, `colDown`), letterpress deboss utilities, and `prefers-reduced-motion` rules.
- `src/app/icon.svg` — Brand favicon matching Artify Peter's monochrome rabbit-head emblem.
- `src/app/page.tsx` — Main page orchestrating the 8-section PEAKOC + Kael Voss conversion arc with editorial Motionsites gallery craft and GSAP ScrollTrigger orchestration.
- `src/data/portfolio.ts` — Typed portfolio dataset (9 real shipped icon studies, verified social proof quotes, 3 conversion packages, 3 async steps, 5 objection-crushing FAQs).
- `src/components/PeterMark.tsx` — Inline vector emblem matching Artify Peter's channel mark.
- `src/components/Navbar.tsx` — Compact sticky editorial header (`64px`), plain text nav links, single high-contrast CTA button, accessible mobile menu drawer.
- `src/components/HeroSection.tsx` — Asymmetric 12-column Atrium-style split hero (`Archivo 900` poster headline + Hormozi value prop + 3-column counter-scrolling icon & color-block mosaic on desktop, clean filmstrip on mobile).
- `src/components/SilentLeakSection.tsx` — 3-column hairline architectural ledger exposing the 3 mobile tap leaks.
- `src/components/CollectionGallery.tsx` — Shelf-Hero rectangular hairline index filter tabs + Pixel-Grid-notched editorial gallery cards + GSAP scroll reveals.
- `src/components/ProjectModal.tsx` — Keyboard-accessible case-study inspector dialog with focus trap, Escape close, primary/secondary view switcher, optical size strip (`120px` to `20px`), and brief pre-fill trigger.
- `src/components/LiveHomeScreenLab.tsx` — Interactive iPhone 16 Pro home-screen simulator comparing Artify Peter's real icons across Light / Dark / Tinted iOS modes and Before-vs-After template comparisons, paired with verified `#1 in Brazil` chart proof and social replies.
- `src/components/CraftAnatomySection.tsx` — Editorial studio desk & Apple superellipse geometry breakdown combining Nano Banana studio craft photography and Artify Peter's vector construction plate.
- `src/components/PricingSection.tsx` — 3-tier Grand Slam Offer stack (`$390 Icon Sprint`, `$790 Flagship Icon System`, `$1,450 Icon + App Brand Kit`) linked directly to the brief form.
- `src/components/ProcessSection.tsx` — 3-step zero-call async workflow (`5-Minute Brief` -> `72-Hour Concepts` -> `Day-5 Vector Kit`).
- `src/components/GuaranteeBand.tsx` — Full-bleed Obsidian contrast band (`#0E1117` + scrimmed `obsidian-guarantee-bg.webp`) presenting the 50/50 Staging Lock Guarantee.
- `src/components/FaqAndBriefSection.tsx` — 5-question single-open FAQ accordion + validated async project brief form with real-time validation, formatted confirmation receipt, clipboard copy for Threads/Contra DM, and verified social channels.
- `src/components/LetterpressFooter.tsx` — Paper Cupboard blind-embossed clay letterpress footer with SVG turbulence grain, clean 3-column links, and giant recessed `ARTIFY PETER` closing wordmark.

## Public Asset Manifest (`/public/assets/`)

- `/assets/work/` — 16 optimized WebP plates (`unomu-dock.webp`, `unomu-iphone.webp`, `dova-board.webp`, `dova-iphone.webp`, `fubo-dock.webp`, `fubo-iphone.webp`, `ai-wave-dock.webp`, `social-swoosh-dock.webp`, `showcase-10-icons.webp`, `productivity-dock.webp`, `meditation-dock.webp`, `pluxi-board.webp`, `deko-board.webp`, `shoe-grid.webp`, `brazil-chart-short.webp`, `avatar-peter.webp`).
- `/assets/icons/` — 8 transparent-corner RGBA squircle icons (`icon-unomu.webp`, `icon-fubo.webp`, `icon-ai.webp`, `icon-social.webp`, `icon-dova-dark.webp`, `icon-dova-light.webp`, `icon-productivity.webp`, `icon-meditation.webp`).
- `/assets/studio/` — 3 Nano Banana WebP visuals (`studio-craft-desk.webp`, `editorial-sculpture-tile.webp`, `obsidian-guarantee-bg.webp`).

## Form Routing & Validation Logic

- Client-side validation checks Name, Email or Social Handle (`@handle` or valid email pattern), App Name / Category, Package Tier, Platforms (at least 1 selected), and Project Notes (`>= 12` characters) with inline `role="alert"` messages.
- Submission renders an instant structured brief receipt with a one-click Copy Brief action and direct deep links to Artify Peter's Threads (`@artify_peter`), Instagram (`@artify_peter`), and Contra work page (`contra.com/uncut_ayu_6izk5adf/work`) so leads convert immediately without broken backend endpoints.
