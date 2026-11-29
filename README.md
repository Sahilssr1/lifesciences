# Somya Life Sciences — Website Redesign

Premium, cinematic, editorial redesign of [somyalifesciences.com](https://www.somyalifesciences.com/)
— Somya Life Sciences / Somya Translators Pvt. Ltd.

React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + React Router
+ GSAP ScrollTrigger + Lenis smooth scrolling.
No backend, no database. The quote/contact form is a simulated submission only
(shows a success state on the page; it sends no email).

## Theme

Life-science theme: clinical white + soft mint (#ECFDF5) + pale lab blue
(#EFF6FF), deep pine-teal ink (#0F2A2E), primary teal (#0D9488 / #0F766E),
scientific blue (#1769AA) as secondary accent. Dark mode: deep pine
(#0B1F1E / #0F2A2E) with bright teal (#2DD4BF) accents and mint text
(#D1FAE5). Sun/Moon toggle in the navbar (localStorage `somya-theme`,
system default, pre-paint). No gold/amber anywhere.

## Animation — Skiper17 card stack

The Expertise section uses a hand-built sticky card stack inspired by
Skiper UI skiper17 — "Card stack with gsap and rotate"
(https://skiper-ui.com/v1/skiper17). The Skiper component source was NOT
copied or installed; our own implementation lives in
`src/components/ExpertiseCardStack.tsx` (GSAP ScrollTrigger scale/rotate
+ Lenis smooth scrolling, `src/lib/lenis.ts`). As the user scrolls, each
expertise card sticks, then scales down slightly and rotates a few
degrees as the next card slides over it. On mobile (&lt;768px) and with
prefers-reduced-motion the cards are a plain stacked list — no overlap,
no clipping. Skiper UI's free version requires attribution, so the
inspiration is credited in the footer and here.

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
