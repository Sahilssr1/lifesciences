import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Earth, FileCheck2, Headphones, ShieldCheck, Timer, Users } from 'lucide-react'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import { Rings, SectionHead } from '../Royal'

/** "Somya at a glance" — credentials band (redesign 2026-11-30, in the
 * site's own Royal Bev language instead of a generic dark stat bar).
 *
 * Full-bleed brand-blue band (framed by the site's wavy dividers in
 * Home.tsx), concentric rings that turn slowly with scroll, a Caveat
 * script eyebrow + giant Anton heading, and six 2px-bordered cream-line
 * tiles: icon disc, index, huge Anton figure that counts up, caption,
 * and a progress rule that draws in. Hover = the site's flat
 * colour-swap (cream fill, blue/navy type). Figures as supplied by the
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
      className="relative overflow-hidden bg-bevred py-16 text-creamtext sm:py-20"
    >
      <motion.div aria-hidden style={{ rotate: ringTurn }} className="pointer-events-none absolute inset-0">
        <Rings />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <SectionHead onRed script="Somya at a glance" title="By the Numbers" />
            <span id="glance-heading" className="sr-only">
              Somya at a glance — by the numbers
            </span>
          </motion.div>
          <motion.p
            className="script max-w-sm text-[1.6rem] leading-tight text-creamtext/85 lg:text-right"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          >
            Precision without borders.
          </motion.p>
        </div>

        <ul ref={grid} className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {STATS.map(({ icon: Icon, value, figure, suffix, kicker, text }, i) => (
            <motion.li
              key={figure}
              initial={reduce ? false : { opacity: 0, y: 36, rotate: i % 2 ? 1.5 : -1.5 }}
              animate={inView ? { opacity: 1, y: 0, rotate: 0 } : undefined}
              transition={{ duration: 0.8, delay: i * 0.09, ease: EASE }}
              className="group relative overflow-hidden border-2 border-creamtext/80 p-6 transition-colors duration-300 hover:bg-creamtext sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-creamtext text-bevred transition-colors duration-300 group-hover:bg-bevred group-hover:text-creamtext">
                  <Icon aria-hidden strokeWidth={1.8} className="h-6 w-6 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
                </span>
                <span className="display text-lg text-creamtext/50 transition-colors duration-300 group-hover:text-bevred/60">
                  0{i + 1}
                </span>
              </div>

              <p className="mt-6 flex items-baseline gap-2 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                {kicker && (
                  <span className="display text-[clamp(1.4rem,2.4vw,2rem)] leading-none text-creamtext/80 transition-colors duration-300 group-hover:text-bevred">
                    {kicker}
                  </span>
                )}
                <span
                  className={`display leading-[0.9] text-creamtext transition-colors duration-300 group-hover:text-bevnavy ${
                    kicker ? 'text-[clamp(2.4rem,4.4vw,3.8rem)]' : 'text-[clamp(3.2rem,6vw,5.2rem)]'
                  }`}
                >
                  {value === null ? figure : <Count to={value} suffix={suffix} start={inView} />}
                </span>
              </p>

              <p className="mt-3 max-w-[30ch] text-[15px] font-semibold leading-snug text-creamtext/85 transition-colors duration-300 group-hover:text-bevnavy/80">
                {text}
              </p>

              {/* Progress rule draws in, then turns blue on hover. */}
              <motion.span
                aria-hidden
                className="absolute inset-x-6 bottom-5 h-[3px] origin-left bg-creamtext/60 transition-colors duration-300 group-hover:bg-bevred sm:inset-x-7"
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
