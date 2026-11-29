import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORISED, SERVICES } from '../../data/content'
import { Reveal } from '../Reveal'
import { Rings, SectionHead } from '../Royal'

const GROUPS = ['Documents', 'Spoken & Sound', 'Digital & Design'] as const

/** Services carousel — Royal Bev "Products", full-bleed RED. 9 Somya
 * services, one per slide: script flavour line, huge service name,
 * navy VIEW SERVICE button → /services, counter "1/9", solid
 * prev/next chevron arrows, concentric rings + large cream disc.
 * prev/next arrows, concentric rings + large cream disc behind the
 * centre image, scroll-linked zoom on the centre image. Prev/next +
 * counter work; swipeable on touch (drag). */
export function ServicesCarousel() {
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const zoom = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [1.12, 1, 1.08])
  const s = SERVICES[idx]

  const go = (d: number) => {
    setDir(d)
    setIdx((i) => (i + SERVICES.length + d) % SERVICES.length)
  }

  return (
    <section
      ref={ref}
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-bevred py-20 text-creamtext sm:py-28"
    >
      <Rings />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHead
            onRed
            script="Nine ways we carry your words"
            title="Our Services"
          />
          <span id="services-heading" className="sr-only">
            Our Services
          </span>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-creamtext/85">
            Customer satisfaction is the target we have always hit — and intend to keep hitting.
            Quality and affordability rarely go together; that is where we come in.
          </p>
        </Reveal>

        <div className="relative mt-12">
          {/* Large cream disc + rings behind the centre image. */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-creamtext/10 lg:block"
          />
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={s.id}
              custom={dir}
              initial={reduce ? false : { opacity: 0, x: 60 * dir }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -60 * dir }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              drag={reduce ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1)
                else if (info.offset.x > 60) go(-1)
              }}
              className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]"
            >
              <div>
                <p className="script text-[2rem] text-creamtext sm:text-[2.4rem]">{s.group}</p>
                <h3 className="display mt-2 text-[clamp(2.8rem,6.5vw,5.5rem)] leading-[0.95] text-creamtext">
                  {s.title}
                </h3>
                <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-creamtext/90">{s.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[15px] font-semibold">
                      <Check className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /> {p}
                    </li>
                  ))}
                </ul>
                <Link to={`/services#${s.id}`} className="btn btn-navy mt-8">
                  View Service <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
              </div>
              <div className="relative mx-auto w-full max-w-[480px]">
                <motion.div style={{ scale: zoom }} className="relative overflow-hidden border-2 border-creamtext shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)]">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                    width={1200}
                    height={800}
                    className="aspect-[4/3] w-full object-cover"
                    draggable={false}
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t-2 border-creamtext/40 bg-bevnavy px-5 py-3.5 text-sm font-bold text-creamtext">
                    <span>{s.title}</span>
                    <span className="text-creamtext/80">
                      {s.no} / 09
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Counter + solid arrows. */}
        <div className="relative mt-12 flex items-center justify-between border-t border-creamtext/25 pt-6">
          <p className="display text-2xl tracking-wide">
            {s.no} <span className="text-creamtext/60">/ 09</span>
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous service"
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-creamtext text-creamtext transition hover:bg-creamtext hover:text-bevred focus-visible:outline-2 focus-visible:outline-creamtext"
            >
              <ChevronLeft className="h-8 w-8" strokeWidth={2.5} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next service"
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-creamtext text-creamtext transition hover:bg-creamtext hover:text-bevred focus-visible:outline-2 focus-visible:outline-creamtext"
            >
              <ChevronRight className="h-8 w-8" strokeWidth={2.5} aria-hidden />
            </button>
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
                    : 'border-bevnavy/25 text-bevnavy hover:border-bevred hover:text-bevred'
                }`}
              >
                {g === 'All' ? 'All services' : g}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 space-y-0 border-t-2 border-bevnavy/30">
          {visible.map((s, i) => (
            <Reveal key={s.id} delay={Math.min(i * 0.03, 0.2)}>
              <article id={s.id} className="grid gap-6 border-b-2 border-bevnavy/30 py-8 lg:grid-cols-[80px_1fr_1.2fr] lg:gap-10">
                <p className="display text-3xl text-bevred">{s.no}</p>
                <div>
                  <h3 className="display text-2xl leading-tight text-bevnavy sm:text-3xl">{s.title}</h3>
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
