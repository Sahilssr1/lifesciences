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
uppercase display, solid — the SVG feTurbulence distress mask was
removed in a fix round because it made every heading invisible;
texture now comes only from the site-wide grain overlay), Caveat
(handwritten script eyebrows/labels), Manrope (body/UI). Sharp-cornered rectangular buttons (red fill/white text,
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
- Skiper53 hover-expand gallery — the Visual Story ("The work, up
  close") fanned/tilted cards were REPLACED by a hand-built vertical
  hover-expand gallery (`src/components/ImageCollage.tsx`): 6 columns
  in a row on desktop, hovering/focusing one expands it with a
  Framer Motion spring while the others contract; tap-to-expand on
  mobile (first panel expanded by default); all panels equal width
  with full captions under prefers-reduced-motion. The Skiper
  component source was NOT fetched, downloaded or installed and the
  shadcn add command was NOT run — no Skiper code is used. The
  footer credit line ("Hover-expand gallery inspired by Skiper UI —
  skiper53") was removed at the owner's request (2026-11-29); the
  design idea is noted in `ImageCollage.tsx`.
- Borders on every rectangle box (2026-11-29) — no plain solid
  rectangle anywhere: every card/panel/button/field carries a visible
  2px border (cream on red sections, red/navy on cream sections; the
  dashed border on "Not listed here?" is kept). Buttons carry a 2px
  border that swaps with the flat colour-swap hover. Circular
  elements (hamburger disc, ISO badge, rings) are left borderless.
  Section backgrounds themselves are unchanged (red bands stay red,
  cream stays cream).
- Navbar — no conventional top bar: transparent ~100px header with
  hamburger far left, centred Somya logo, circled language badge far right
  — a working switcher since 2026-11-29 (`LanguageSwitcher.tsx`): 25
  languages via Google machine translation, Google's script loaded only
  once a visitor picks a language, choice remembered in the `googtrans`
  cookie, Google's own banner/tooltip hidden, labelled as machine
  translation in the dropdown. On scroll the
  header hides and the hamburger becomes a fixed solid-red circle
  top-left; click opens a full-screen red overlay menu with a
  functional search pill that filters the service links.
- No preloader (removed 2026-11-29): the site opens straight to the
  hero — no 0 → 100 count, no reveal delay. The hero's own
  per-letter text reveal, drifting blurred background blobs and
  Ken Burns photo zoom are the only intro motion (all static under
  prefers-reduced-motion).
- ISO 17100:2015 CONFIRMED current (user, 2026-11-29): the footer,
  Intro, Expertise, meta description and hero badge all say
  ISO 17100:2015.

## Content source

All copy, services, offices and claims are from somyalifesciences.com only.
`lifesciences.xlsx` is a **competitor list of 13 life-sciences translation firms** —
it is NOT Somya's profile. No competitor names, emails, links, stats or claims
appear on this site; it was used only as competitive framing (lifecycle /
patient-facing vs physician-facing grouping).

Logo: the red ST monogram uploaded by the user 2026-11-29
(`public/logo.png` and `public/footer-logo.png`, 676×369 PNG,
transparent background — no white chip/card behind it anywhere).
It is paired with an Anton text wordmark "SOMYA / LIFE SCIENCES"
(navy on cream, cream on red) in the header, overlay menu and
footer, and appears on its own as the favicon. On red
backgrounds (overlay menu) the CREAM variant is used instead
(`public/logo-cream.png`, generated 2026-11-29 by recolouring the
red pixels of `logo.png` to cream #f5f2e9 with PIL, alpha kept):
cream monogram directly on red, NO disc, NO circle, NO chip. The old
225×80 logo files are backed up locally in `.backup/` (gitignored,
not deployed). The old logo's embedded "ISO 17100:2015 Certified Company"
text is gone with it — no ISO number is on the logo; the ISO 17100:2015
line remains as footer text.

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
