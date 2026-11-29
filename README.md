# Somya Life Sciences — Website Redesign

Premium, cinematic, editorial redesign of [somyalifesciences.com](https://www.somyalifesciences.com/)
— Somya Life Sciences / Somya Translators Pvt. Ltd.

React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + React Router
+ GSAP ScrollTrigger + Lenis smooth scrolling.
No backend, no database. The quote/contact form is a simulated submission only
(shows a success state on the page; it sends no email).

## Theme — Royal Bev visual language (design reference only)

Warm textured cream (#E9E7DC / #DDDBD3), brand red (#BB2A40), deep navy
(#162355). Three type voices, NO serif: Anton (very condensed bold
uppercase display, distressed via an SVG feTurbulence mask + site-wide
grain overlay), Caveat (handwritten script eyebrows/labels), Manrope
(body/UI). Sharp-cornered rectangular buttons (red fill/white text,
navy for VIEW buttons; flat colour-swap hover, no shadow/lift).
Wavy/curved SVG dividers (cream ↔ red), concentric-ring motifs in red
sections, line/clip text reveals (GSAP ScrollTrigger / Framer Motion),
scroll-linked zoom on the carousel centre image, fanned/tilted cards.
No marquee/ticker, no auto-playing video. **Single cream theme — no
dark mode**: the dark/white toggle and the dark theme were removed
entirely in this rebuild (`src/theme.tsx` deleted, pre-paint dark
script removed from `index.html`); the old `somya-theme` localStorage
key is never read or written and is harmless. The life-science
teal/mint palette was replaced by cream/red/navy.

No Royal Bev business content, products, branding, logo, text or
company details were copied — Royal Bev was used as a visual/design
reference only. All copy, services, offices and claims are Somya's.

## What was dropped / changed in the Royal Bev rebuild

- Goldie variant selector (01/02/03) — dropped; the Royal Bev hero has
  none. Hero is now two lines of giant distressed red type
  ("SOMYA" / "LIFE SCIENCES") with a tall lab photograph dead centre
  in front of both lines, cropped by the bottom edge, no CTA in the
  hero viewport.
- Giant SCIENCE wordmark — dropped.
- Dark/white toggle + dark theme — removed (see Theme above).
- Skiper17 sticky card stack — REPLACED by a Royal Bev-style red
  section: 7 expertise areas as oversized numbered rows (01–07) with
  full 2-sentence descriptions, chips and "Discuss a {title} project"
  links. `src/components/ExpertiseCardStack.tsx` was deleted and the
  Skiper credit line was removed from the footer.
- Navbar — no conventional top bar: transparent ~100px header with
  hamburger far left, centred Somya logo, circled "EN" badge far right
  (visual badge only — Somya has no language toggle). On scroll the
  header hides and the hamburger becomes a fixed solid-red circle
  top-left; click opens a full-screen red overlay menu with a
  functional search pill that filters the service links.
- Preloader on every page load: plain cream screen, huge distressed
  red number counting 0 → 100 in ~2.4s, then the page reveals.
- ISO badge says "ISO CERTIFIED" with no number: the logo says
  ISO 17100:2015, the site text says ISO 9001:2015, and which is
  current is unconfirmed.

## Content source

All copy, services, offices and claims are from somyalifesciences.com only.
`lifesciences.xlsx` is a **competitor list of 13 life-sciences translation firms** —
it is NOT Somya's profile. No competitor names, emails, links, stats or claims
appear on this site; it was used only as competitive framing (lifecycle /
patient-facing vs physician-facing grouping).

Logo: the live site's own `images/logo.png` (Somya Translators Pvt. Ltd.,
ISO 17100:2015 Certified Company), saved as `public/logo.png`.

## Develop

```bash
npm install
npm run dev
npm run build
```

## Deploy

Vercel (SPA rewrites in `vercel.json`):

```bash
vercel --prod
```
