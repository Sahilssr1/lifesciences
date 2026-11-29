import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { IMG } from '../../data/content'
import { WordRise } from '../Reveal'

/**
 * Goldie-style hero, adapted — structure and feeling only, Somya content.
 * Full-bleed single viewport, sunny gold radial background, giant glossy
 * bubble wordmark behind a tall centre visual, left headline column,
 * right variant selector (01 Clinical Trials / 02 Regulatory / 03 Medical
 * Devices), bottom bar with CTAs / stat / stepper. Cursor-driven gentle
 * wobble on the centre card; switching variant replays the intro.
 */
const VARIANTS = [
  {
    no: '01',
    name: 'Clinical Trials',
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
  const [idx, setIdx] = useState(0)
  const v = VARIANTS[idx]
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)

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
      className="relative flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(120%_90%_at_50%_38%,#FFE873_0%,#FFD93D_42%,#F5B81E_68%,#E9A319_100%)] pt-[76px] dark:bg-[radial-gradient(120%_90%_at_50%_38%,#3a2c08_0%,#241c05_45%,#14100a_78%,#0e0b06_100%)]"
    >
      {/* dark vignette across lower third for legibility */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 via-black/10 to-transparent dark:from-black/60" />

      {/* Giant background wordmark — sized to FIT the viewport, never
          cropped mid-letter. Top word: max ~60vw wide; SCIENCE: ~40vw.
          Both sit with a clear margin from the viewport edges. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={v.word}
            initial={reduce ? false : { opacity: 0, y: 40, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="wordmark absolute right-[3vw] top-[9%] whitespace-nowrap text-[15vw] lg:text-[12vw]"
          >
            {v.word}
          </motion.p>
        </AnimatePresence>
        <p className="wordmark absolute bottom-[4%] left-[3vw] whitespace-nowrap text-[10vw] opacity-50 lg:text-[7.5vw]">
          SCIENCE
        </p>
      </div>

      {/* Main 3-column layer */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-5 pb-6 pt-8 sm:px-8 lg:grid-cols-[minmax(0,30%)_minmax(0,1fr)_minmax(0,25%)] lg:gap-6 lg:pt-4">
        {/* Left headline column */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/70 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-ink dark:border-white/20 dark:bg-white/10 dark:text-creamtext">
            <ShieldCheck className="h-4 w-4 text-amberdeep dark:text-amber" aria-hidden /> ISO 9001:2015 CERTIFIED
          </p>
          <h1 id="hero-heading" className="bubble mt-5 min-h-[7.8rem] text-[2.6rem] font-extrabold text-ink sm:min-h-[8.6rem] sm:text-5xl lg:min-h-[10.2rem] lg:text-[3.4rem] dark:text-creamtext">
            <AnimatePresence mode="wait">
              <motion.span
                key={v.no}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
                className="block"
              >
                <WordRise text={v.headline} />
                <br />
                <WordRise text={v.headline2} delayStep={0.09} />
              </motion.span>
            </AnimatePresence>
          </h1>
          <AnimatePresence mode="wait">
            <motion.p
              key={v.no + '-desc'}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink/75 dark:text-creamtext/80"
            >
              {v.desc}
            </motion.p>
          </AnimatePresence>
          <p className="mt-4 text-sm font-semibold text-ink/60 dark:text-creamtext/60">
            Bridging science, language &amp; global healthcare — from clinical trials to product launch.
          </p>
          {/* CTA row — solid backdrop so the links never sit directly on
              the SCIENCE wordmark. "Explore Our Services" lives only in
              the bottom bar (Goldie bar); the mid-hero duplicate is removed. */}
          <div className="mt-7 flex flex-wrap items-center gap-4 rounded-2xl bg-white/70 p-3 shadow-sm ring-1 ring-black/5 backdrop-blur-sm dark:bg-black/40 dark:ring-white/10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 rounded-full bg-ink px-5 py-2.5 text-[15px] font-bold text-white transition hover:bg-black dark:bg-amber dark:text-ink"
            >
              Contact Our Experts <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-[15px] font-bold text-ink underline decoration-amberdeep/40 underline-offset-4 transition hover:text-amberdeep dark:text-creamtext dark:hover:text-amber"
            >
              See all services <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Centre visual — fixed-height container that stays mounted
            during variant switches, so the image never vanishes. The
            AnimatePresence is mode="wait" INSIDE the fixed aspect box:
            the exiting image is absolutely positioned, the box keeps its
            height, and the new image enters into the same box. */}
        <div className="relative mx-auto w-full max-w-[420px]">
          <motion.div
            style={reduce ? undefined : { rotateX: rx, rotateY: ry, x: cx, y: cy, transformPerspective: 900 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={v.no}
                  initial={reduce ? false : { opacity: 0, scale: 0.94, y: 24, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -16 }}
                  transition={{ type: 'spring', stiffness: 110, damping: 16 }}
                  className="absolute inset-0 overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(26,20,8,0.55)] ring-4 ring-white/70 dark:ring-white/15"
                >
                  <img
                    src={v.image}
                    alt={v.alt}
                    fetchPriority="high"
                    width={900}
                    height={1150}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink/85 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-sm">
                    <span>{v.caption}</span>
                    <span className="text-white/60">{v.no} / 03</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Floating chips — kept mounted (no AnimatePresence exit
                wait), so they never all disappear mid-switch; each chip
                animates in quickly with a short stagger. */}
            <div className="contents">
              {v.chips.map((c, i) => (
                <motion.span
                  key={c}
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.05 + i * 0.08, type: 'spring', stiffness: 160, damping: 15 }}
                  className={`absolute z-10 rounded-full bg-cream/95 px-3.5 py-2 text-xs font-bold text-ink shadow-lg ring-1 ring-black/5 dark:bg-carddark dark:text-creamtext ${
                    i === 0 ? '-left-3 top-[12%] sm:-left-8' : i === 1 ? '-right-2 top-[46%] sm:-right-7' : '-left-2 bottom-[20%] sm:-left-6'
                  }`}
                >
                  {c}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right variant selector — solid background in BOTH themes and
            at every breakpoint, so the label and pills sit on a solid
            surface and never on the DEVICES wordmark (no white blur
            smear). Pills have room: nowrap + wider padding. */}
        <div className="relative z-20 rounded-3xl bg-white/85 p-5 shadow-lg ring-1 ring-black/10 backdrop-blur-md dark:bg-black/45 dark:ring-white/15">
          <p className="inline-block rounded-full bg-ink px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-white dark:bg-amber dark:text-ink">CHOOSE A FOCUS</p>
          <div className="mt-3 flex gap-1.5 rounded-full bg-white/90 p-1.5 ring-1 ring-black/5 dark:bg-white/10" role="group" aria-label="Choose a service focus">
            {VARIANTS.map((item, i) => (
              <button
                key={item.no}
                type="button"
                onClick={() => setIdx(i)}
                aria-pressed={idx === i}
                className={`min-w-0 flex-1 whitespace-nowrap rounded-full px-2 py-2 text-[12px] font-bold transition sm:px-3 sm:text-[13px] ${
                  idx === i ? 'bg-ink text-white shadow dark:bg-amber dark:text-ink' : 'text-ink/70 hover:text-ink dark:text-creamtext/70 dark:hover:text-creamtext'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={v.no + '-side'}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-5"
            >
              <p className="font-bubble text-2xl font-extrabold text-ink dark:text-creamtext">{v.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-creamtext/70">{v.desc}</p>
              <ul className="mt-4 space-y-2">
                {v.chips.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-sm font-semibold text-ink dark:text-creamtext">
                    <span aria-hidden className="h-2 w-2 rounded-full bg-honey" /> {c}
                  </li>
                ))}
              </ul>
              <Link to="/services" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-amberdeep underline underline-offset-4 dark:text-amber">
                See all services <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-5 pb-7 pt-2 sm:px-8">
        <Link to="/services" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white shadow dark:bg-amber dark:text-ink">
          Explore Our Services <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <p className="flex flex-wrap items-center gap-x-2 text-sm font-bold tracking-wide text-ink [word-spacing:0.25em] dark:text-creamtext">
          <span className="whitespace-nowrap"><span className="font-bubble text-xl">100</span>&nbsp;languages</span>
          <span className="mx-2 text-ink/30" aria-hidden>·</span>
          <span className="whitespace-nowrap"><span className="font-bubble text-xl">24×7</span>&nbsp;coordination</span>
          <span className="mx-2 text-ink/30" aria-hidden>·</span>
          <span className="whitespace-nowrap"><span className="font-bubble text-xl">3&nbsp;hrs</span>&nbsp;free-quote&nbsp;reply</span>
        </p>
        <div className="ml-auto flex items-center gap-3">
          <span className="font-bubble text-lg font-extrabold text-ink dark:text-creamtext">{v.no} / 03</span>
          <button type="button" onClick={prev} aria-label="Previous focus" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-ink shadow ring-1 ring-black/5 transition hover:bg-white dark:bg-white/10 dark:text-creamtext">
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" onClick={next} aria-label="Next focus" className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shadow transition hover:bg-black dark:bg-amber dark:text-ink">
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" onClick={() => document.querySelector('#intro')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Scroll down" className="hidden h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:bg-white/60 sm:flex dark:border-white/25 dark:text-creamtext">
            <ArrowLeft className="h-5 w-5 rotate-[-90deg]" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  )
}
