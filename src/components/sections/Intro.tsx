import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowUpRight, BadgeCheck, Clock, Globe2, UserCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { IMG } from '../../data/content'

/** About intro — "A small team in Delhi / OUR COMPANY".
 * Redesign 2026-11-30: an EDITORIAL SPREAD. All copy, the /about button
 * and the showAboutButton prop are unchanged.
 *
 * 1. Masthead: script eyebrow, then "OUR ◖photo◗ COMPANY" — a pill of a
 *    doctor writing on a medical chart opens INSIDE the headline.
 * 2. Spread (lg: 5 / 7 columns):
 *    LEFT (sticky on desktop) — tall portrait revealed by a clip wipe,
 *    (reviewer marking up documents in red pen), scroll-scrubbed zoom,
 *    colour-graded on hover; a giant OUTLINED
 *    "100" counts up over its lower edge; a tilted instant-print of
 *    interpreters on headsets straightens on hover; the review caption below.
 *    RIGHT — the lead paragraph is SCROLL-SCRUBBED word by word (each
 *    word inks from faint to solid navy as you read down; the ISO claim
 *    inks in red), then the second paragraph and the About button.
 * 3. Pull-quote band: the Steiner quote across the full width, words
 *    rising in sequence, oversized red quote mark, thin rules.
 * 4. Ledger: the four claims as ruled rows (number · title · line ·
 *    icon); on hover a navy fill sweeps in from the left.
 * prefers-reduced-motion: no scrub/parallax, everything fully inked. */

const EASE = [0.22, 1, 0.36, 1] as const

const LEDGER = [
  { icon: BadgeCheck, title: 'ISO 17100:2015 Certified', body: 'A dedicated life-science document translation practice.' },
  { icon: Globe2, title: 'Up to 100 languages', body: '100% professional, human-generated translation.' },
  { icon: UserCheck, title: 'Native-speaker review', body: 'The best professionals and native speakers of the target language.' },
  { icon: Clock, title: 'Deadlines never missed', body: 'The essence of time drives how Somya Translators works.' },
] as const

/** Lead paragraph as segments; `strong` segments ink in red and stay bold. */
const LEAD: { text: string; strong?: boolean }[] = [
  {
    text:
      'Somya Life Sciences began with a simple problem: people could not understand each other, and in healthcare that misunderstanding matters most. Through our dedication to LifeScience documents Translation practice —',
  },
  { text: 'ISO 17100:2015 Certified', strong: true },
  {
    text:
      '— Somya Life Science is helping life sciences and healthcare companies reach the global market, providing localization and life science translation services that back their endeavours, from clinical trials to product launch.',
  },
]

const QUOTE = '“All acts of communication are acts of translation.”'

/* ───────────────────────── helpers ───────────────────────── */

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: 1.8, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, reduce, to])
  return <span ref={ref}>{val}</span>
}

/** One scroll-inked word. */
function InkWord({
  word,
  progress,
  range,
  strong,
}: {
  word: string
  progress: MotionValue<number>
  range: [number, number]
  strong?: boolean
}) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <>
      <motion.span style={{ opacity }} className={strong ? 'font-extrabold text-bevred' : undefined}>
        {word}
      </motion.span>{' '}
    </>
  )
}

/** Lead paragraph: words ink in as the paragraph scrolls through the
 * reading zone (85% → 40% of the viewport). The full text is in the DOM
 * at all times (screen readers / Google Translate read it normally). */
function ScrollInkParagraph({ className }: { className: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 40%'] })

  const words = LEAD.flatMap((seg) =>
    seg.text.split(/\s+/).filter(Boolean).map((w) => ({ w, strong: !!seg.strong })),
  )
  const n = words.length

  if (reduce) {
    return (
      <p ref={ref} className={className}>
        {LEAD.map((seg, i) =>
          seg.strong ? (
            <strong key={i} className="font-extrabold text-bevred">
              {seg.text}{' '}
            </strong>
          ) : (
            <span key={i}>{seg.text} </span>
          ),
        )}
      </p>
    )
  }

  return (
    <p ref={ref} className={className}>
      {words.map(({ w, strong }, i) => (
        <InkWord
          key={i}
          word={w}
          strong={strong}
          progress={scrollYProgress}
          range={[i / n, Math.min(1, (i + 2) / n)]}
        />
      ))}
    </p>
  )
}

/* ───────────────────────── section ───────────────────────── */

export default function Intro({ showAboutButton = true }: { showAboutButton?: boolean }) {
  const reduce = useReducedMotion()
  const spread = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: spread, offset: ['start end', 'end start'] })
  const portraitScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.18, 1.02])
  const printY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60])
  const numberY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30])

  const inViewOnce = { once: true, margin: '-80px' } as const

  return (
    <section id="intro" aria-labelledby="intro-heading" className="relative overflow-clip bg-cream pb-20 pt-10 sm:pb-28 sm:pt-14">
      {/* Faint editorial grid lines behind everything (desktop). */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="mx-auto grid h-full max-w-7xl grid-cols-12 px-8">
          {[3, 6, 9].map((c) => (
            <span key={c} className="h-full border-r border-bevnavy/[0.06]" style={{ gridColumnStart: c }} />
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* ───────── 1. Masthead ───────── */}
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <motion.p
              className="script text-[1.9rem] text-bevnavy sm:text-[2.4rem]"
              initial={reduce ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={inViewOnce}
              transition={{ duration: 0.8, ease: EASE }}
            >
              A small team in Delhi
            </motion.p>

            <h2
              id="intro-heading"
              aria-label="Our Company"
              className="display mt-2 flex flex-wrap items-center gap-x-[0.18em] gap-y-1 text-[clamp(3.4rem,10.5vw,9rem)] leading-[0.88] text-bevnavy"
            >
              <span aria-hidden className="word-mask">
                <motion.span
                  className="word-inner"
                  initial={reduce ? false : { y: '105%' }}
                  whileInView={{ y: 0 }}
                  viewport={inViewOnce}
                  transition={{ duration: 0.9, ease: EASE }}
                >
                  Our
                </motion.span>
              </span>

              {/* Photo pill opening inside the headline. */}
              <motion.span
                aria-hidden
                className="relative inline-block h-[0.74em] overflow-hidden rounded-full border-2 border-bevnavy align-middle"
                initial={reduce ? false : { width: '0em', opacity: 0 }}
                whileInView={{ width: '1.85em', opacity: 1 }}
                viewport={inViewOnce}
                transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
                style={reduce ? { width: '1.85em' } : undefined}
              >
                <img
                  src={`${IMG.introChart}&w=500&h=220`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </motion.span>

              <span aria-hidden className="word-mask">
                <motion.span
                  className="word-inner text-bevred"
                  initial={reduce ? false : { y: '105%' }}
                  whileInView={{ y: 0 }}
                  viewport={inViewOnce}
                  transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
                >
                  Company
                </motion.span>
              </span>
            </h2>
          </div>

          {/* Masthead side note: issue-style meta line. */}
          <motion.div
            className="flex items-center gap-3 self-start border-y-2 border-bevnavy py-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-bevnavy/70 lg:mb-4 lg:self-end"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inViewOnce}
            transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
          >
            <span>Somya Translators Pvt. Ltd.</span>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-bevred" />
            <span>Delhi</span>
          </motion.div>
        </header>

        {/* ───────── 2. Spread ───────── */}
        <div ref={spread} className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* LEFT — sticky image column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="relative mx-auto max-w-[440px] lg:max-w-none">
                {/* Portrait: clip wipe in, scroll zoom, colour-grade on hover.
                    The in-view trigger is on this element BEFORE the clip
                    starts (variants), so a zero-area clip never blocks it. */}
                <motion.div
                  className="group relative aspect-[4/5] overflow-hidden border-2 border-bevnavy bg-creamdark"
                  initial={reduce ? false : 'hidden'}
                  whileInView="show"
                  viewport={inViewOnce}
                  variants={{
                    hidden: { clipPath: 'inset(0% 0% 92% 0%)' },
                    show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.3, ease: EASE } },
                  }}
                >
                  <motion.img
                    src={`${IMG.introReview}&w=900&h=1125`}
                    srcSet={[600, 900, 1200].map((w) => `${IMG.introReview}&w=${w}&h=${Math.round(w * 1.25)} ${w}w`).join(', ')}
                    sizes="(min-width: 1024px) 36vw, 90vw"
                    alt="Reviewer marking up printed documents with a red pen at a desk"
                    loading="lazy"
                    decoding="async"
                    width={900}
                    height={1125}
                    style={{ scale: portraitScale }}
                    className="h-full w-full object-cover saturate-[0.85] transition-[filter] duration-700 group-hover:saturate-[1.15]"
                  />
                  {/* Warm-to-navy grade + label strip. */}
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bevnavy/55 via-bevnavy/0 to-bevred/10 transition-opacity duration-700 group-hover:opacity-70" />
                  <span className="absolute left-0 top-0 bg-bevnavy px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.24em] text-creamtext">
                    Fig. 01 — The review desk
                  </span>
                </motion.div>

                {/* Giant outlined count over the lower edge. */}
                <motion.div style={{ y: numberY }} className="pointer-events-none absolute -bottom-8 left-3 sm:-left-6">
                  <p className="display text-outline-red text-[clamp(6rem,13vw,10rem)] leading-[0.8]">
                    <CountUp to={100} />
                  </p>
                  <p className="mt-2 inline-block bg-bevred px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-creamtext">
                    Languages, human-generated
                  </p>
                </motion.div>

                {/* Tilted instant print, straightens on hover. */}
                <motion.div style={{ y: printY }} className="absolute -right-2 top-[8%] w-[38%] sm:-right-8">
                  <motion.figure
                    className="border-2 border-bevnavy bg-creamtext p-2 pb-7 shadow-[0_24px_40px_-20px_rgba(22,35,85,0.6)]"
                    initial={reduce ? false : { opacity: 0, rotate: 18, scale: 0.7 }}
                    whileInView={{ opacity: 1, rotate: 6, scale: 1 }}
                    whileHover={reduce ? undefined : { rotate: 0, scale: 1.06 }}
                    viewport={inViewOnce}
                    transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                  >
                    <img
                      src={`${IMG.introInterp}&w=400&h=400`}
                      alt="Interpreters wearing headsets at work"
                      loading="lazy"
                      decoding="async"
                      width={400}
                      height={400}
                      className="aspect-square w-full object-cover"
                    />
                    <figcaption className="script mt-1.5 text-center text-[1.15rem] leading-none text-bevnavy">
                      in every language
                    </figcaption>
                  </motion.figure>
                </motion.div>
              </div>

              <motion.p
                className="mt-16 max-w-md border-l-[3px] border-bevred pl-4 text-sm leading-relaxed text-bevnavy/75"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inViewOnce}
                transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
              >
                Translation review is done with the assistance and expertise of the best
                professionals, along with the proficiency of native speakers of the target
                language, for each project undertaken.
              </motion.p>
            </div>
          </div>

          {/* RIGHT — reading column */}
          <div className="lg:col-span-7 lg:pl-6">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-bevred">— Who we are</p>
            <ScrollInkParagraph className="mt-5 text-[1.35rem] font-medium leading-[1.55] text-bevnavy sm:text-[1.6rem] lg:text-[1.75rem]" />

            <motion.div
              className="mt-10 grid gap-6 border-t-2 border-bevnavy/15 pt-8 sm:grid-cols-[auto_1fr] sm:gap-8"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inViewOnce}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <span aria-hidden className="display text-[3.2rem] leading-none text-bevred/25">02</span>
              <p className="max-w-2xl text-[16px] leading-relaxed text-bevnavy/80">
                In this era of life in the fast lane, the value of time has often been taken for
                granted. It is the essence of time — and the need for medical translation — that
                is the driving force of our functioning at Somya Translators Pvt. Ltd., where
                deadlines are never missed. We intend to keep this growth consistent through our
                translation quality system and cost-effective services, and through a distinct
                approach to translation risk management. Gaining new clients is not our main
                priority; retaining positive relationships with all our existing clients is.
              </p>
            </motion.div>

            {showAboutButton && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inViewOnce}
                transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              >
                <Link to="/about" className="btn btn-red-on-cream group mt-10">
                  About Somya
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </motion.div>
            )}
          </div>
        </div>

        {/* ───────── 3. Pull-quote band ───────── */}
        <figure className="relative mt-24 border-y-2 border-bevnavy py-12 sm:mt-32 sm:py-16">
          <span aria-hidden className="display pointer-events-none absolute -top-[0.42em] left-0 select-none bg-cream pr-4 text-[7rem] leading-none text-bevred sm:text-[9rem]">
            “
          </span>
          <blockquote>
            <p className="display text-[clamp(2rem,5.6vw,4.6rem)] leading-[1.02] text-bevnavy">
              {QUOTE.split(' ').map((w, i) => (
                <span key={i} className="word-mask mr-[0.22em]">
                  <motion.span
                    className="word-inner"
                    initial={reduce ? false : { y: '105%' }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </p>
          </blockquote>
          <figcaption className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <cite className="text-sm font-extrabold uppercase not-italic tracking-[0.2em] text-bevred">— George Steiner</cite>
            <p className="max-w-xl text-[15px] leading-relaxed text-bevnavy/75 sm:text-right">
              This wonderful quote is the crux of all our business activities — an assurance
              that we give our best shot every time.
            </p>
          </figcaption>
        </figure>

        {/* ───────── 4. Ledger ───────── */}
        <ul className="mt-16 border-t-2 border-bevnavy sm:mt-20">
          {LEDGER.map(({ icon: Icon, title, body }, i) => (
            <motion.li
              key={title}
              className="group relative overflow-hidden border-b-2 border-bevnavy"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
            >
              {/* Navy sweep on hover. */}
              <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-bevnavy transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              <div className="relative grid grid-cols-[3rem_1fr_auto] items-center gap-x-4 gap-y-2 px-1 py-6 sm:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1.4fr)_auto] sm:gap-8 sm:px-4 sm:py-7">
                <span className="display text-xl text-bevred transition-colors duration-500 group-hover:text-creamtext/60 sm:text-2xl">
                  0{i + 1}
                </span>
                <h3 className="display text-[1.45rem] leading-tight text-bevnavy transition-colors duration-500 group-hover:text-creamtext sm:text-[2rem]">
                  {title}
                </h3>
                <Icon
                  aria-hidden
                  strokeWidth={1.8}
                  className="h-7 w-7 text-bevred transition-all duration-500 group-hover:-rotate-[8deg] group-hover:scale-110 group-hover:text-creamtext sm:order-last sm:h-8 sm:w-8"
                />
                <p className="col-span-2 col-start-2 text-[15px] leading-relaxed text-bevnavy/75 transition-colors duration-500 group-hover:text-creamtext/80 sm:col-span-1 sm:col-start-auto">
                  {body}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
