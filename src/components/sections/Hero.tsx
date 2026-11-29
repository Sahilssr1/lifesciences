import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { IMG } from '../../data/content'
import { scrollToTarget } from '../../lib/lenis'

/**
 * Goldie-structure hero, rethemed life-science — structure only, Somya content.
 * Full-bleed single viewport, clinical mint-to-white gradient with a subtle
 * molecule dot pattern, giant wordmark behind a tall centre visual, left headline column,
 * right variant selector (01 Clinical Trials / 02 Regulatory / 03 Medical
 * Devices), bottom bar with CTAs / stat / stepper. Cursor-driven gentle
 * wobble on the centre card.
 *
 * GEOMETRY (measured, 1920x1000 and 1440x900 — do not reintroduce overlap):
 * - Header is 76px. Top wordmark: top 88px, 6.5vw at lg (125px at 1920,
 *   94px at 1440), line-height 0.82 → bottom edge ≈ 190px (1920) /
 *   165px (1440), right margin fixed 80px (right-20). APPROVAL (8
 *   letters, widest word) is ≈ 680px wide at 1920 / ≈ 510px at 1440,
 *   so the full word fits with ≥60px to spare on both sides.
 * - Main grid is items-start with pt-44 at lg (176px), so the centre
 *   image top = 76 + 176 = 252px. Gap wordmark-bottom → image-top is
 *   ≈62px at 1920 and ≈87px at 1440 — the first letter of TRIALS /
 *   APPROVAL / DEVICES is never covered by the image.
 * - SCIENCE is NOT absolutely positioned (that was the bug: absolute
 *   bottom-[118px] put it behind the left CTA card, which sits ~78px
 *   above the section bottom, and its bottom bled off the hero).
 *   It is now a FLOW row between the grid and the bottom bar, so
 *   layout guarantees it: the CTA card is inside the grid above it
 *   (≥140px clear at 1920px) and the bottom bar is below it — no
 *   overlap with any letter is possible at any viewport height.
 * - Variant switches are a TRUE crossfade: all 3 images stay mounted
 *   stacked in the fixed aspect box (opacity only), all 3 are preloaded
 *   on mount, and headline/desc crossfade opacity-only inside containers
 *   sized by a hidden sizer to the TALLEST variant (no fixed min-height
 *   — the 4-line variant-03 headline used to overflow its 11rem box
 *   onto the subtext). The mid-transition frame always shows a
 *   complete image and headline, never a blank box or clipped fragment.
 */
const VARIANTS = [
  {
    no: '01',
    name: 'Clinical Trials',
    short: 'Consent, protocols & patient leaflets',
    word: 'TRIALS',
    headline: 'Science,',
    headline2: 'spoken everywhere.',
    desc: 'Consent forms, protocols and patient leaflets — translated so every participant understands, and every regulator trusts the record.',
    image: IMG.clinical,
    alt: 'Scientist working with samples in a laboratory',
    caption: 'Clinical trial translation',
    chips: ['Informed Consent Forms', 'Native-speaker review', 'ISO 9001:2015 Certified'],
  },
  {
    no: '02',
    name: 'Regulatory',
    short: 'Dossiers, brochures & study reports',
    word: 'APPROVAL',
    headline: 'Every word,',
    headline2: 'clinically exact.',
    desc: 'Dossiers, brochures and study reports written for the scrutiny they will face — exact terms, exact audience, exact meaning.',
    image: IMG.regulatory,
    alt: 'Regulatory documentation and planning documents on a desk',
    caption: 'Regulatory documentation',
    chips: ['Investigator Brochures', 'Clinical Study Reports', '100 languages'],
  },
  {
    no: '03',
    name: 'Medical Devices',
    short: 'Instructions, labels & trial material',
    word: 'DEVICES',
    headline: 'The science stays',
    headline2: 'exact. In every language.',
    desc: 'Instructions, labels and trial material for devices that touch lives — clear in every language, faithful to the original.',
    image: IMG.devices,
    alt: 'Medical team at work in a clinical setting',
    caption: 'Medical device translation',
    chips: ['Medical Devices', 'Patient Information', '24×7 coordination'],
  },
]

export default function Hero() {
  // Initial variant is ALWAYS 01 Clinical Trials, deterministically.
  // Deliberately NOT persisted: no localStorage/sessionStorage read
  // here (only the theme is persisted, in theme.tsx). The QA report of
  // a variant-03 headline on a first load was a stale edge cache — the
  // page was loaded in the same minute the afc87b0 deploy went live —
  // not app state: every build since f7a8c9e has defaulted to idx 0.
  const DEFAULT_VARIANT = 0
  const [idx, setIdx] = useState(DEFAULT_VARIANT)
  const v = VARIANTS[idx]
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)

  // Preload all 3 variant images on mount, so a switch never shows
  // a blank box while the incoming image loads.
  useEffect(() => {
    VARIANTS.forEach((item) => {
      const im = new Image()
      im.src = item.image
    })
  }, [])

  // Cursor-driven wobble (lightweight, disabled for reduced motion)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 120, damping: 16 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 120, damping: 16 })
  const cx = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 90, damping: 18 })
  const cy = useSpring(useTransform(my, [-0.5, 0.5], [-8, 8]), { stiffness: 90, damping: 18 })

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const prev = () => setIdx((i) => (i + VARIANTS.length - 1) % VARIANTS.length)
  const next = () => setIdx((i) => (i + 1) % VARIANTS.length)

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(120%_90%_at_50%_38%,#ffffff_0%,#f0fdf9_42%,#d1fae5_68%,#a7f3d0_100%)] pt-[76px] dark:bg-[radial-gradient(120%_90%_at_50%_38%,#14332f_0%,#0f2a2e_45%,#0b1f1e_78%,#081716_100%)]"
    >
      {/* dark vignette across lower third for legibility */}
      <div aria-hidden className="dna-dots pointer-events-none absolute inset-0 opacity-60" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/70 via-white/20 to-transparent dark:from-black/60" />

      {/* Giant background wordmark (top word only). 6.5vw at lg with a
          fixed 80px right margin: APPROVAL, the widest word, is ≈680px
          at 1920px / ≈510px at 1440px, so the full word fits with room
          to spare. Its bottom edge clears the centre image top (252px)
          by ≈62px at 1920px and ≈87px at 1440px. SCIENCE is NOT here:
          it was absolutely positioned at bottom-[118px] and the left
          CTA card (bottom ≈78px above the section bottom) sat on top
          of it while its bottom bled off the hero — see the flow row
          below the grid instead. The word crossfades opacity-only
          (mode="sync"), never unmount-then-enter. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <AnimatePresence mode="sync" initial={false}>
          <motion.p
            key={v.word}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="wordmark absolute right-20 top-[88px] whitespace-nowrap text-[10vw] lg:text-[6.5vw]"
          >
            {v.word}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Main 3-column layer — items-start + large top padding so the
          centre image starts below the top wordmark (see geometry note
          above). On mobile the padding is smaller (pt-24) because the
          wordmark is smaller there. */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-start gap-8 px-5 pb-6 pt-24 sm:px-8 lg:grid-cols-[minmax(0,30%)_minmax(0,1fr)_minmax(0,25%)] lg:gap-6 lg:pt-44">
        {/* Left headline column */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/70 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-ink dark:border-white/20 dark:bg-white/10 dark:text-minttext">
            <ShieldCheck className="h-4 w-4 text-pinedeep dark:text-teallight" aria-hidden /> ISO 9001:2015 CERTIFIED
          </p>
          {/* Headline crossfades opacity-only inside a container sized
              by a HIDDEN SIZER: all 3 headlines stacked in one grid
              cell, invisible but in flow, so the h1 grows to the
              TALLEST headline at the current width. The old fixed
              min-height (11rem at lg) was too small for the 4-line
              variant-03 headline ("The science stays / exact. In every
              language."), which overflowed the box and sat on top of
              the subtext below. With the sizer the subtext always
              starts below the longest headline, at every width — no
              min-height can go stale when the column narrows. The
              visible headline crossfades absolutely on top of it. */}
          <h1
            id="hero-heading"
            className="bubble relative mt-5 text-[2.6rem] font-extrabold text-ink sm:text-5xl lg:text-[3.4rem] dark:text-minttext"
          >
            <span aria-hidden className="invisible grid">
              {VARIANTS.map((item) => (
                <span key={item.no} className="col-start-1 row-start-1 block">
                  {item.headline}
                  <br />
                  {item.headline2}
                </span>
              ))}
            </span>
            <AnimatePresence mode="sync" initial={false}>
              <motion.span
                key={v.no}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="absolute inset-0 block"
              >
                {v.headline}
                <br />
                {v.headline2}
              </motion.span>
            </AnimatePresence>
          </h1>
          {/* Subtext: same hidden-sizer pattern as the headline — the
              box grows to the tallest description at the current
              width, so a 4-line description at narrow widths can
              never overflow into the "Bridging…" line below it. */}
          <div className="relative mt-5">
            <span aria-hidden className="invisible grid">
              {VARIANTS.map((item) => (
                <span key={item.no} className="col-start-1 row-start-1 block max-w-sm text-[15px] leading-relaxed">
                  {item.desc}
                </span>
              ))}
            </span>
            <AnimatePresence mode="sync" initial={false}>
              <motion.p
                key={v.no + '-desc'}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="absolute inset-0 max-w-sm text-[15px] leading-relaxed text-ink/75 dark:text-minttext/80"
              >
                {v.desc}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="mt-4 text-sm font-semibold text-ink/60 dark:text-minttext/60">
            Bridging science, language &amp; global healthcare — from clinical trials to product launch.
          </p>
          {/* CTA row — solid backdrop so the links never sit directly on
              the SCIENCE wordmark. "See all services" lives ONLY here
              (the duplicate in the right card was removed). */}
          <div className="mt-7 flex flex-wrap items-center gap-4 rounded-2xl bg-white/70 p-3 shadow-sm ring-1 ring-black/5 backdrop-blur-sm dark:bg-black/40 dark:ring-white/10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 rounded-full bg-ink px-5 py-2.5 text-[15px] font-bold text-white transition hover:bg-black dark:bg-tealbright dark:text-ink"
            >
              Contact Our Experts <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-[15px] font-bold text-ink underline decoration-tealdeep/40 underline-offset-4 transition hover:text-pinedeep dark:text-minttext dark:hover:text-teallight"
            >
              See all services <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Centre visual — ALL 3 variant images stay mounted, stacked
            absolutely in the fixed aspect box, opacity crossfade only.
            The outgoing image stays visible until the incoming one has
            faded in over it, so the frame is never a blank box. */}
        <div className="relative mx-auto w-full max-w-[420px]">
          <motion.div
            style={reduce ? undefined : { rotateX: rx, rotateY: ry, x: cx, y: cy, transformPerspective: 900 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(15,42,46,0.55)] ring-4 ring-white/70 dark:ring-white/15">
              {VARIANTS.map((item, i) => (
                <div
                  key={item.no}
                  aria-hidden={i !== idx}
                  className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                    i === idx ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={i === idx ? item.alt : ''}
                    fetchPriority={i === idx ? 'high' : 'low'}
                    width={900}
                    height={1150}
                    className="h-full w-full object-cover"
                  />
                  {/* Solid ink caption bar — no transparency, white text,
                      so it reads on the dark photo in both themes. */}
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/15 bg-pine px-5 py-3.5 text-sm font-bold text-white">
                    <span>{item.caption}</span>
                    <span className="text-white/90">{item.no} / 03</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Floating chips — positioned INSIDE the image bounds
                (left-3 / right-3, never negative offsets), max-width
                capped so the longest chip ("Native-speaker review")
                cannot spill past the image's right edge. */}
            <div className="contents">
              {v.chips.map((c, i) => (
                <motion.span
                  key={c}
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.05 + i * 0.08, type: 'spring', stiffness: 160, damping: 15 }}
                  className={`absolute z-10 max-w-[80%] rounded-full bg-mint/95 px-3.5 py-2 text-center text-xs font-bold leading-tight text-ink shadow-lg ring-1 ring-black/5 dark:bg-pinecard dark:text-minttext ${
                    i === 0 ? 'left-3 top-[12%]' : i === 1 ? 'right-3 top-[46%]' : 'left-3 bottom-[20%]'
                  }`}
                >
                  {c}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right variant selector — rebuilt as a vertical list of 3
            full-width buttons (no narrow segmented pill, no truncation):
            each button shows its number, full label and short
            descriptor, wrapping normally, with gaps between options
            in both themes. "Clinical Trials", "Regulatory" and
            "Medical Devices" each render in full inside their button. */}
        <div className="relative z-20 rounded-3xl bg-white/85 p-5 shadow-lg ring-1 ring-black/10 backdrop-blur-md dark:bg-black/45 dark:ring-white/15">
          <p className="inline-block rounded-full bg-ink px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-white dark:bg-tealbright dark:text-ink">CHOOSE A FOCUS</p>
          <div className="mt-4 space-y-2.5" role="group" aria-label="Choose a service focus">
            {VARIANTS.map((item, i) => {
              const active = idx === i
              return (
                <button
                  key={item.no}
                  type="button"
                  onClick={() => setIdx(i)}
                  aria-pressed={active}
                  className={`flex w-full items-start gap-3 rounded-2xl px-4 py-3 text-left transition ${
                    active
                      ? 'bg-ink text-white shadow dark:bg-tealbright dark:text-ink'
                      : 'bg-white/60 text-ink ring-1 ring-black/10 hover:bg-white dark:bg-white/5 dark:text-minttext dark:ring-white/10 dark:hover:bg-white/10'
                  }`}
                >
                  <span className="shrink-0 pt-0.5 font-display text-lg font-extrabold leading-none">{item.no}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block whitespace-normal text-[15px] font-bold leading-snug">{item.name}</span>
                    <span
                      className={`mt-0.5 block whitespace-normal text-[13px] leading-snug ${
                        active ? 'text-white/75 dark:text-ink/70' : 'text-ink/60 dark:text-minttext/60'
                      }`}
                    >
                      {item.short}
                    </span>
                  </span>
                  {active && <Check className="mt-1 h-4 w-4 shrink-0" aria-hidden />}
                </button>
              )
            })}
          </div>
          {/* Selected-focus detail — chips only, opacity crossfade,
              no repeated headline/desc and no duplicate "See all
              services" link (that link lives once, in the left CTA
              card above). */}
          <div className="relative mt-5 min-h-[6.5rem]">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={v.no + '-side'}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="absolute inset-0"
              >
                <p className="text-[11px] font-bold tracking-[0.18em] text-ink/50 dark:text-minttext/50">IN THIS FOCUS</p>
                <ul className="mt-3 space-y-2">
                  {v.chips.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-sm font-semibold text-ink dark:text-minttext">
                      <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-tealdeep" /> {c}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* SCIENCE wordmark — IN FLOW between the grid and the bottom
          bar, not absolutely positioned. Flow layout guarantees the
          full word is visible: the CTA card lives inside the grid
          above (its bottom is ~140px+ clear of this row at 1920px)
          and the bottom bar is below it. No letter can be covered
          or bleed off the hero at any viewport height. */}
      <div aria-hidden className="relative z-0 mx-auto w-full max-w-7xl select-none px-5 pb-1 pt-4 sm:px-8">
        <p className="wordmark-science whitespace-nowrap text-[10vw] leading-[0.82] lg:text-[5vw]">
          SCIENCE
        </p>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-5 pb-7 pt-2 sm:px-8">
        <Link to="/services" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white shadow dark:bg-tealbright dark:text-ink">
          Explore Our Services <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <p className="flex flex-wrap items-center gap-x-2 text-sm font-bold tracking-wide text-ink [word-spacing:0.25em] dark:text-minttext">
          <span className="whitespace-nowrap"><span className="font-display text-xl">100</span>&nbsp;languages</span>
          <span className="mx-2 text-ink/30" aria-hidden>·</span>
          <span className="whitespace-nowrap"><span className="font-display text-xl">24×7</span>&nbsp;coordination</span>
          <span className="mx-2 text-ink/30" aria-hidden>·</span>
          <span className="whitespace-nowrap"><span className="font-display text-xl">3&nbsp;hrs</span>&nbsp;free-quote&nbsp;reply</span>
        </p>
        <div className="ml-auto flex items-center gap-3">
          <span className="font-display text-lg font-extrabold text-ink dark:text-minttext">{v.no} / 03</span>
          <button type="button" onClick={prev} aria-label="Previous focus" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-ink shadow ring-1 ring-black/5 transition hover:bg-white dark:bg-white/10 dark:text-minttext">
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" onClick={next} aria-label="Next focus" className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shadow transition hover:bg-black dark:bg-tealbright dark:text-ink">
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" onClick={() => scrollToTarget('#intro')} aria-label="Scroll down" className="hidden h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:bg-white/60 sm:flex dark:border-white/25 dark:text-minttext">
            <ArrowLeft className="h-5 w-5 rotate-[-90deg]" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  )
}
