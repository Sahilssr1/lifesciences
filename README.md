# Somya Life Sciences — Website Redesign

Premium, cinematic, editorial redesign of [somyalifesciences.com](https://www.somyalifesciences.com/)
— Somya Life Sciences / Somya Translators Pvt. Ltd.

React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + React Router.
No backend, no database. The quote/contact form is a simulated submission only
(shows a success state on the page; it sends no email).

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
