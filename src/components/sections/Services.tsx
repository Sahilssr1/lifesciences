import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORISED, SERVICES } from '../../data/content'
import { Reveal } from '../Reveal'

const GROUPS = ['Documents', 'Spoken & Sound', 'Digital & Design'] as const
const EASE = [0.22, 1, 0.36, 1] as const
const TOTAL = String(SERVICES.length).padStart(2, '0')
/** Auto-advance interval (ms). */
const AUTOPLAY_MS = 5000
// No drop-shadow() after url(): Chrome renders that chain solid black.
const CUTOUT_FILTER = 'brightness(1.04) contrast(1.06) url(#svc-cutout)'

/** First sentence of a service body — the one-line "flavour" under the title. */
const lead = (body: string) => body.split(/(?<=\.)\s/)[0]

/** Services carousel — redesign 2026-11-29 after Royal Bev's
 * "Meet the speed / Our Products" section (layout reference only; all
 * copy is Somya's).
 *
 * Full-bleed RED. Script eyebrow + giant cream "OUR SERVICES" top-left,
 * oversized "01 / 09" counter top-right. Centre stage: concentric
 * rings around a large cream disc holding the service photo as a
 * circle, with a navy number badge breaking out of the disc edge.
 * Below: script group line, huge service name, its first sentence,
 * point chips and a VIEW SERVICE button → /services#id. Round
 * prev/next arrows flank the disc; a numbered rail jumps to any one.
 *
 * Motion: per slide the photo circle spins/scales in, the title rises
 * from a clip mask, the counter digit rolls, the rings pulse once;
 * scroll slowly turns the ring stack; swipe (drag), keyboard ←/→ and
 * the rail all work. prefers-reduced-motion: cross-fades only.
 *
 * COMPACT (2026-12-01): on lg+ the disc and caption sit side by side
 * (rail spans underneath) and padding/type are tighter — the section
 * dropped from ~1460px to well under one screen tall at 1440×900.
 *
 * AUTOPLAY: advances every 5s; the active rail segment fills as a
 * progress bar. Pauses while hovered, keyboard-focused, dragged, off
 * screen or in a hidden tab; any manual change restarts the timer.
 * A pause/play button sits by the rail (WCAG 2.2.2). Off by default
 * under prefers-reduced-motion. */
export function ServicesCarousel() {
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const reduce = useReducedMotion() ?? false
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ringRotate = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -18, reduce ? 0 : 18])
  const ringScale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [0.9, 1, 1.06])
  const s = SERVICES[idx]

  // ── Autoplay state ──
  const [playing, setPlaying] = useState(!reduce)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  // 20% of this tall section (~1400px) — a higher ratio can't be met on
  // short laptop/phone viewports, which would stall autoplay entirely.
  const inView = useInView(ref, { amount: 0.2 })
  const running = playing && !reduce && !hovered && !focused && !dragging && inView && pageVisible

  useEffect(() => {
    if (reduce) setPlaying(false)
  }, [reduce])

  useEffect(() => {
    const onVis = () => setPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const go = useCallback((d: number) => {
    setDir(d)
    setIdx((i) => (i + SERVICES.length + d) % SERVICES.length)
  }, [])
  const goTo = (next: number) => {
    if (next === idx) return
    setDir(next > idx ? 1 : -1)
    setIdx(next)
  }

  // Advance after AUTOPLAY_MS; restarts on every slide change or resume.
  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => go(1), AUTOPLAY_MS)
    return () => window.clearTimeout(t)
  }, [running, idx, go])

  // Preload neighbouring slide photos so a swap never flashes empty.
  useEffect(() => {
    const n = SERVICES.length
    for (const svc of [SERVICES[(idx + 1) % n], SERVICES[(idx + n - 1) % n]]) {
      const im = new Image()
      im.src = `${svc.cutout}&w=900`
    }
  }, [idx])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  const photoMotion = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, scale: 0.7, rotate: dir * 25 },
        animate: { opacity: 1, scale: 1, rotate: 0 },
        exit: { opacity: 0, scale: 0.75, rotate: dir * -25 },
      }

  return (
    <section
      ref={ref}
      id="services"
      aria-labelledby="services-heading"
      aria-roledescription="carousel"
      // overflow-clip, NOT overflow-hidden: the ring stack overflows the
      // section, and a hidden-overflow box is still programmatically
      // scrollable — focusing an arrow scrolled the whole stage sideways.
      className="relative overflow-clip bg-bevred pb-14 pt-12 text-creamtext sm:pb-16 sm:pt-14"
    >
      {/* ───────── Header row ───────── */}
      <div className="relative z-20 mx-auto flex max-w-7xl items-start justify-between gap-6 px-5 sm:px-8">
        <div>
          <Reveal>
            <p className="script text-[1.5rem] text-creamtext sm:text-[1.9rem]">Nine ways we carry your words</p>
          </Reveal>
          <h2 id="services-heading" className="display mt-1 text-[clamp(2.6rem,6.5vw,5.2rem)] leading-[0.9] text-creamtext">
            <span className="word-mask">
              <motion.span
                className="word-inner"
                initial={reduce ? false : { y: '105%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                Our Services
              </motion.span>
            </span>
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-creamtext/80">
              Customer satisfaction is the target we have always hit — and intend to keep hitting.
              Quality and affordability rarely go together; that is where we come in.
            </p>
          </Reveal>
        </div>

        {/* Oversized counter — the current number rolls. */}
        <p className="display hidden shrink-0 items-baseline text-[clamp(2.6rem,5vw,4.4rem)] leading-none sm:flex">
          <span className="sr-only" aria-live="polite">
            Service {s.no} of {TOTAL}: {s.title}
          </span>
          <span aria-hidden className="relative inline-block overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={s.no}
                className="inline-block"
                initial={reduce ? { opacity: 0 } : { y: dir > 0 ? '100%' : '-100%' }}
                animate={reduce ? { opacity: 1 } : { y: 0 }}
                exit={reduce ? { opacity: 0 } : { y: dir > 0 ? '-100%' : '100%' }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {s.no}
              </motion.span>
            </AnimatePresence>
          </span>
          <span aria-hidden className="ml-2 text-creamtext/45">
            / {TOTAL}
          </span>
        </p>
      </div>

      {/* ───────── Stage: rings + disc + arrows ───────── */}
      <div
        className="relative mx-auto mt-12 max-w-7xl px-5 outline-none sm:mt-8 sm:px-8 lg:mt-6 lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-x-10"
        tabIndex={0}
        onKeyDown={onKey}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={(e) => setFocused(e.currentTarget.matches(':focus-visible, :has(:focus-visible)'))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false)
        }}
        aria-label="Services carousel — use the left and right arrow keys to browse"
      >
        {/* lg: disc column (padded so the flanking arrows fit) */}
        <div className="lg:px-24">
        <div className="relative mx-auto aspect-square w-[min(62vw,340px)] lg:w-[min(28vw,360px)]">
          {/* Concentric rings centred on the disc: scroll turns them,
              each slide change pulses them once. */}
          <motion.div aria-hidden style={{ rotate: ringRotate, scale: ringScale }} className="pointer-events-none absolute inset-0">
            {[1.45, 1.9, 2.4, 2.95].map((m, i) => (
              <motion.span
                key={`${m}-${idx}`}
                className={`absolute left-1/2 top-1/2 rounded-full border-2 ${
                  i % 2 ? 'border-dashed border-creamtext/15' : 'border-[#4a93bf]'
                }`}
                style={{ width: `${m * 100}%`, height: `${m * 100}%`, x: '-50%', y: '-50%' }}
                initial={reduce ? false : { scale: 0.94, opacity: 0.4 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: i * 0.06, ease: EASE }}
              />
            ))}
          </motion.div>

          {/* Cream disc. */}
          <div className="absolute inset-0 rounded-full bg-cream shadow-[0_50px_90px_-40px_rgba(0,0,0,0.55)]" />

          {/* Cut-out filter (same technique as the hero): the object's
              white studio sweep becomes transparent, so the object sits
              ON the cream disc like Royal Bev's can. Applied INLINE (a
              fragment url() in the external CSS is not resolved against
              the page by every browser). */}
          <svg aria-hidden width="0" height="0" className="absolute">
            <filter id="svc-cutout" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -3 -3 -3 0 7.8" result="cut" />
              {/* Keep the source's own transparency: without this, empty
                  (RGB 0, alpha 0) pixels — letterbox, or the whole image
                  while it loads — come out opaque BLACK. */}
              <feComposite in="cut" in2="SourceGraphic" operator="in" />
            </filter>
          </svg>

          {/* Soft contact shadow on the disc under the object. */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-[14%] left-1/2 h-[9%] w-[52%] -translate-x-1/2 rounded-[50%] bg-bevnavy/25 blur-xl"
          />

          {/* Cut-out object, swapped per slide; swipeable. Larger than
              the disc so it breaks out of the edge; the radial mask
              feathers the photo's crop edges. */}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={s.id}
              className="absolute -inset-[6%] z-[5]"
              {...photoMotion}
              transition={{ duration: 0.75, ease: EASE }}
              drag={reduce ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragStart={() => setDragging(true)}
              onDragEnd={(_, info) => {
                setDragging(false)
                if (info.offset.x < -60) go(1)
                else if (info.offset.x > 60) go(-1)
              }}
              style={{ touchAction: 'pan-y' }}
            >
              <motion.div
                className="h-full w-full"
                animate={reduce ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              >
                <img
                  src={`${s.cutout}&w=900`}
                  alt={s.cutoutAlt}
                  loading="lazy"
                  decoding="async"
                  width={900}
                  height={900}
                  draggable={false}
                  style={{ filter: CUTOUT_FILTER }}
                  className="svc-cutout h-full w-full cursor-grab object-contain active:cursor-grabbing"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Number badge breaking out of the disc edge. */}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={`badge-${s.id}`}
              aria-hidden
              className="absolute right-[1%] top-[5%] z-10 flex h-[22%] w-[22%] flex-col items-center justify-center rounded-full border-2 border-creamtext bg-bevnavy text-creamtext shadow-xl"
              initial={reduce ? { opacity: 0 } : { scale: 0, rotate: -40 }}
              animate={reduce ? { opacity: 1 } : { scale: 1, rotate: -8 }}
              exit={reduce ? { opacity: 0 } : { scale: 0 }}
              transition={{ duration: 0.6, delay: reduce ? 0 : 0.25, ease: EASE }}
            >
              <span className="display text-[clamp(1.2rem,3.4vw,2.2rem)] leading-none">{s.no}</span>
              <span className="mt-0.5 text-[clamp(7px,1.1vw,10px)] font-extrabold tracking-[0.2em] text-creamtext/70">
                SERVICE
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Arrows flanking the disc. */}
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous service"
            className="group absolute left-0 top-1/2 z-20 flex h-12 w-12 -translate-x-[115%] -translate-y-1/2 items-center justify-center rounded-full border-2 border-creamtext bg-bevred text-creamtext transition-colors duration-300 hover:bg-creamtext hover:text-bevred sm:h-16 sm:w-16 lg:-translate-x-[160%]"
          >
            <ChevronLeft className="h-7 w-7 transition-transform duration-300 group-hover:-translate-x-0.5" strokeWidth={2.5} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next service"
            className="group absolute right-0 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 translate-x-[115%] items-center justify-center rounded-full border-2 border-creamtext bg-bevred text-creamtext transition-colors duration-300 hover:bg-creamtext hover:text-bevred sm:h-16 sm:w-16 lg:translate-x-[160%]"
          >
            <ChevronRight className="h-7 w-7 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2.5} aria-hidden />
          </button>
        </div>
        </div>

        {/* ───────── Caption ───────── */}
        <div className="relative z-10 mx-auto mt-8 max-w-3xl text-center lg:mx-0 lg:mt-0 lg:text-left">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.3 }}
            >
              <motion.p
                className="script text-[1.6rem] text-creamtext/90 sm:text-[1.9rem]"
                initial={reduce ? false : { y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              >
                {s.group}
              </motion.p>
              <h3 className="display mt-1 text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[0.95] text-creamtext">
                <span className="word-mask">
                  <motion.span
                    className="word-inner"
                    initial={reduce ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
                  >
                    {s.title}
                  </motion.span>
                </span>
              </h3>
              <motion.p
                className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-creamtext/85 lg:mx-0"
                initial={reduce ? false : { y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
              >
                {lead(s.body)}
              </motion.p>
              <ul className="mx-auto mt-4 flex max-w-2xl flex-wrap justify-center gap-2 lg:mx-0 lg:justify-start">
                {s.points.map((p, i) => (
                  <motion.li
                    key={p}
                    className="flex items-center gap-1.5 border-2 border-creamtext/50 px-3 py-1.5 text-[13px] font-semibold"
                    initial={reduce ? false : { y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.35 + i * 0.06, ease: EASE }}
                  >
                    <Check className="h-4 w-4 shrink-0" aria-hidden /> {p}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          <Link to={`/services#${s.id}`} className="btn btn-cream group mt-6">
            View Service{' '}
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>

        {/* ───────── Numbered rail + pause/play ───────── */}
        <div className="relative z-10 mx-auto mt-8 flex max-w-3xl items-center gap-3 sm:gap-4 lg:col-span-2 lg:mt-10 lg:max-w-none">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause automatic slideshow' : 'Play automatic slideshow'}
          aria-pressed={!playing}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-creamtext text-creamtext transition-colors duration-300 hover:bg-creamtext hover:text-bevred"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4 translate-x-[1px]" aria-hidden />}
        </button>
        <div
          className="flex flex-1 items-center justify-center gap-1.5 sm:gap-2"
          role="group"
          aria-label="Choose a service"
        >
          {SERVICES.map((svc, i) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${svc.no} — ${svc.title}`}
              aria-current={i === idx ? 'true' : undefined}
              className="group relative flex h-9 flex-1 items-end justify-center pb-1.5"
            >
              <span
                className={`display text-[13px] transition-colors duration-300 ${
                  i === idx ? 'text-creamtext' : 'text-creamtext/45 group-hover:text-creamtext/80'
                }`}
              >
                {svc.no}
              </span>
              <span className="absolute inset-x-0 bottom-0 h-[3px] bg-creamtext/20" />
              {i === idx && (
                <motion.span
                  layoutId="svc-rail"
                  className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-creamtext/45"
                  transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                >
                  {/* Progress fill: runs for AUTOPLAY_MS while autoplay is
                      live, sits full while paused. */}
                  <motion.span
                    key={`${idx}-${running}`}
                    className="absolute inset-0 origin-left bg-creamtext"
                    initial={{ scaleX: running ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: running ? AUTOPLAY_MS / 1000 : 0, ease: 'linear' }}
                  />
                </motion.span>
              )}
            </button>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}

/** Full service list — used on /services below the carousel:
 * filter chips + all 9 services with descriptions. */
export function ServicesList() {
  const [group, setGroup] = useState<(typeof GROUPS)[number] | 'All'>('All')
  const visible = group === 'All' ? SERVICES : SERVICES.filter((s) => s.group === group)

  return (
    <section aria-labelledby="services-list-heading" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 id="services-list-heading" className="display text-[clamp(2.4rem,6vw,4.5rem)] text-bevnavy">
            All nine services
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter services by type">
            {(['All', ...GROUPS] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                aria-pressed={group === g}
                className={`border-2 px-5 py-2.5 font-display text-sm uppercase tracking-wide transition ${
                  group === g
                    ? 'border-bevnavy bg-bevred text-creamtext'
                    : 'border-bevnavy/60 text-bevnavy hover:border-bevred hover:text-bevred'
                }`}
              >
                {g === 'All' ? 'All services' : g}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 space-y-6">
          {visible.map((s, i) => (
            <Reveal key={s.id} delay={Math.min(i * 0.03, 0.2)}>
              <article id={s.id} className="grid gap-6 border-2 border-bevnavy px-5 py-8 sm:px-8 lg:grid-cols-[80px_1fr_1.2fr] lg:gap-10">
                <p className="display text-3xl text-bevred">{s.no}</p>
                <div>
                  <h3 className="display text-2xl text-bevnavy sm:text-3xl" style={{ lineHeight: 1.08 }}>
                    {s.title}
                  </h3>
                  <p className="mt-1 text-sm font-bold tracking-wide text-bevnavy/60">{s.group}</p>
                  <ul className="mt-4 space-y-1.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-[14px] font-semibold text-bevnavy">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-bevred" aria-hidden /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="leading-relaxed text-bevnavy/85">{s.body}</p>
                  <Link
                    to="/contact"
                    className="mt-4 inline-flex items-center gap-2 font-display text-sm uppercase tracking-wide text-bevred underline-offset-4 hover:underline"
                  >
                    Get a free quote <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-sm leading-relaxed text-bevnavy/75">
          <strong className="text-bevnavy">Also categorised:</strong> {CATEGORISED.join(' · ')}.
        </p>
      </div>
    </section>
  )
}

export default ServicesCarousel
