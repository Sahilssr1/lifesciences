import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Earth, FileCheck2, Headphones, ShieldCheck, Timer, Users } from 'lucide-react'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import { Rings } from '../Royal'

/** "Somya at a glance" — credentials band (redesign 2026-11-30, in the
 * site's own Royal Bev language instead of a generic dark stat bar).
 *
 * Full-bleed brand-blue band (framed by the site's wavy dividers in
 * Home.tsx), concentric rings that turn slowly with scroll, a Manrope
 * script eyebrow + giant Anton heading, and six 2px-bordered cream-line
 * tiles: icon disc, index, huge Anton figure that counts up, caption,
 * and a progress rule that draws in. Hover = the site's flat
 * colour-swap (cream fill, blue/navy type). COMPACT (2026-12-01): one
 * row of six tiles on xl (3×2 md, 2×3 phones), smaller type and padding.
 * Figures as supplied by the
 * site owner. prefers-reduced-motion: static. */

type Stat = {
  icon: ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean }>
  /** Count-up target, or null for a fixed figure. */
  value: number | null
  figure: string
  suffix?: string
  kicker?: string
  text: string
}

const STATS: Stat[] = [
  { icon: ShieldCheck, value: null, kicker: 'ISO', figure: '17100:2015', text: 'Certified translation company — parent certification, current' },
  { icon: Timer, value: 17, suffix: '+', figure: '17+', text: 'Years of experience' },
  { icon: Earth, value: 4000, suffix: '+', figure: '4,000+', text: 'Language experts worldwide' },
  { icon: Users, value: 2000, suffix: '+', figure: '2,000+', text: 'Clients worldwide' },
  { icon: FileCheck2, value: 10000, suffix: '+', figure: '10,000+', text: 'Projects completed' },
  { icon: Headphones, value: null, figure: '24/7', text: 'Customer support, across time zones' },
]

const EASE = [0.22, 1, 0.36, 1] as const

function Count({ to, suffix = '', start }: { to: number; suffix?: string; start: boolean }) {
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!start || reduce) return
    const c = animate(0, to, { duration: 2, ease: EASE, onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [start, reduce, to])
  return (
    <>
      {v.toLocaleString('en-US')}
      {suffix}
    </>
  )
}

export default function StatsBar() {
  const ref = useRef<HTMLElement>(null)
  const grid = useRef<HTMLUListElement>(null)
  const inView = useInView(grid, { once: true, margin: '-80px' })
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ringTurn = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-12, 12])

  return (
    <section
      ref={ref}
      id="at-a-glance"
      aria-labelledby="glance-heading"
      className="relative overflow-hidden bg-bevred py-10 text-creamtext sm:py-12"
    >
      <motion.div aria-hidden style={{ rotate: ringTurn }} className="pointer-events-none absolute inset-0">
        <Rings />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <p className="script text-[1.4rem] text-creamtext sm:text-[1.7rem]">Somya at a glance</p>
            <p className="display mt-0.5 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[0.95] text-creamtext">By the Numbers</p>
            <span id="glance-heading" className="sr-only">
              Somya at a glance — by the numbers
            </span>
          </motion.div>
          <motion.p
            className="script max-w-sm text-[1.3rem] leading-tight text-creamtext/85 sm:text-[1.5rem] lg:text-right"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          >
            Precision without borders.
          </motion.p>
        </div>

        <ul ref={grid} className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:mt-8 xl:grid-cols-6">
          {STATS.map(({ icon: Icon, value, figure, suffix, kicker, text }, i) => (
            <motion.li
              key={figure}
              initial={reduce ? false : { opacity: 0, y: 36, rotate: i % 2 ? 1.5 : -1.5 }}
              animate={inView ? { opacity: 1, y: 0, rotate: 0 } : undefined}
              transition={{ duration: 0.8, delay: i * 0.09, ease: EASE }}
              className="group relative overflow-hidden border-2 border-creamtext/80 p-4 pb-6 transition-colors duration-300 hover:bg-creamtext sm:p-5 sm:pb-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-creamtext text-bevred transition-colors duration-300 group-hover:bg-bevred group-hover:text-creamtext">
                  <Icon aria-hidden strokeWidth={1.8} className="h-[18px] w-[18px] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
                </span>
                <span className="display text-sm text-creamtext/50 transition-colors duration-300 group-hover:text-bevred/60">
                  0{i + 1}
                </span>
              </div>

              <p className="mt-3 flex flex-wrap items-baseline gap-x-1.5 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                {kicker && (
                  <span className="display text-[1.1rem] leading-none text-creamtext/80 transition-colors duration-300 group-hover:text-bevred">
                    {kicker}
                  </span>
                )}
                <span
                  className={`display leading-[0.9] text-creamtext transition-colors duration-300 group-hover:text-bevnavy ${
                    kicker ? 'text-[clamp(1.5rem,2vw,1.9rem)]' : 'text-[clamp(2rem,3vw,2.7rem)]'
                  }`}
                >
                  {value === null ? figure : <Count to={value} suffix={suffix} start={inView} />}
                </span>
              </p>

              <p className="mt-1.5 max-w-[30ch] text-[12.5px] font-semibold leading-snug sm:text-[13px] text-creamtext/85 transition-colors duration-300 group-hover:text-bevnavy/80">
                {text}
              </p>

              {/* Progress rule draws in, then turns blue on hover. */}
              <motion.span
                aria-hidden
                className="absolute inset-x-4 bottom-3 h-[2px] origin-left bg-creamtext/60 transition-colors duration-300 group-hover:bg-bevred sm:inset-x-5"
                initial={reduce ? false : { scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : undefined}
                transition={{ duration: 1.2, delay: 0.4 + i * 0.09, ease: EASE }}
              />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
