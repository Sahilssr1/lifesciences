import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import HeroFlutedGlass from '../HeroFlutedGlass'

/** HERO — Somya copy only.
 *
 * 2026-11-30: the flask still-life ("bottle animation") was removed, the
 * theme moved from red to blue (#0066cc), and the background is now a
 * LIGHT FLUTED-GLASS animation (HeroFlutedGlass: pale drifting light
 * refracted through vertical glass ribs on a 2D canvas; it replaced the
 * earlier wave canvas).
 *
 * COMPOSITION:
 * - Two lines of giant Anton type — "SOMYA" / "LIFE SCIENCES" — centred
 *   over the fluted glass.
 * - Circular navy ISO 17100:2015 badge top-left (rotating ring text),
 *   navy tagline + rotating focus line top-right (lg+). Below lg both
 *   move into a flow row under the type so nothing collides.
 *
 * MOTION (Framer Motion, transform/opacity only):
 * - Per-letter clip reveal on the headline (staggered).
 * - Scroll: type drifts down slower than the page; side elements fade.
 * - Fluted-glass light drifts continuously (paused off screen).
 * - prefers-reduced-motion: everything static, all text visible. */

const FOCUS_WORDS = ['Clinical Trials', 'Regulatory', 'Medical Devices'] as const
const EASE = [0.22, 1, 0.36, 1] as const

function AnimatedWord({
  word,
  baseDelay,
  reduce,
  className,
}: {
  word: string
  baseDelay: number
  reduce: boolean
  className: string
}) {
  return (
    <span className={className}>
      {word.split('').map((letter, i) =>
        letter === ' ' ? (
          <span key={i} className="inline-block w-[0.22em]" />
        ) : (
          <motion.span
            key={`${letter}-${i}`}
            initial={reduce ? false : { y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: baseDelay + i * 0.05, ease: EASE }}
            className="inline-block will-change-transform"
          >
            {letter}
          </motion.span>
        ),
      )}
    </span>
  )
}

function RotatingFocus({ reduce, align }: { reduce: boolean; align: 'end' | 'center' }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % FOCUS_WORDS.length), 3000)
    return () => window.clearInterval(id)
  }, [reduce])

  return (
    <div
      className={`mt-3 flex items-center gap-2 whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.18em] text-bevred ${
        align === 'end' ? 'justify-end' : 'justify-center'
      }`}
    >
      <span className="text-bevnavy/60">Focus</span>
      <span className="relative inline-block min-w-[9ch] text-left">
        <AnimatePresence mode="wait">
          <motion.span
            key={FOCUS_WORDS[index]}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="inline-block border-b-2 border-bevred pb-0.5"
          >
            {FOCUS_WORDS[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  )
}

/** Circular ISO badge: navy ring, rotating ring text, red centre. */
function IsoBadge({ size, reduce }: { size: number; reduce: boolean }) {
  return (
    <div
      className="group relative flex items-center justify-center rounded-full border-2 border-bevnavy bg-cream text-bevnavy shadow-[0_18px_40px_-18px_rgba(22,35,85,0.45)] transition-transform duration-500 ease-out hover:scale-[1.06]"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        aria-hidden
        className={`absolute inset-0 h-full w-full ${reduce ? '' : 'hero-spin group-hover:[animation-duration:6s]'}`}
      >
        <defs>
          <path id="hero-badge-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text className="fill-bevnavy" style={{ fontFamily: 'var(--font-body)', fontWeight: 800, fontSize: 15.5, letterSpacing: 3.2 }}>
          <textPath href="#hero-badge-ring">CERTIFIED TRANSLATION • ISO 17100:2015 • </textPath>
        </text>
      </svg>
      <span className="relative flex h-[52%] w-[52%] flex-col items-center justify-center rounded-full bg-bevred text-creamtext">
        <span className="display leading-none" style={{ fontSize: size * 0.12 }}>
          ISO
        </span>
        <span className="display leading-none" style={{ fontSize: size * 0.1 }}>
          17100
        </span>
      </span>
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion() ?? false
  const ref = useRef<HTMLElement>(null)

  // Scroll parallax: type sinks slowly as the page scrolls.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const typeY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140])
  const sideOpacity = useTransform(scrollYProgress, [0, 0.45], [1, reduce ? 1 : 0])

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="hero relative isolate flex flex-col overflow-hidden bg-cream pt-[100px] md:h-svh md:min-h-[620px]"
    >
      <h1 id="hero-heading" className="sr-only">
        Somya Life Sciences — Bridging Science, Language &amp; Global Healthcare
      </h1>

      {/* Background animation: light fluted glass — drifting pale light
          refracted through vertical glass ribs (HeroFlutedGlass). */}
      <HeroFlutedGlass reduce={reduce} />

      {/* ───────── TYPE ─────────
          Giant SOMYA / LIFE SCIENCES centred over the wave background
          (the flask still-life was removed 2026-11-30). */}
      <motion.div
        aria-hidden
        style={{ y: typeY }}
        translate="no"
        className="hero-type notranslate pointer-events-none relative z-20 flex select-none flex-col items-center px-2 text-center pt-6 md:absolute md:inset-x-0 md:top-[100px] md:bottom-[6svh] md:justify-center md:pt-0"
      >
        <span className="word-mask block">
          <AnimatedWord
            word="SOMYA"
            baseDelay={0.1}
            reduce={reduce}
            className="word-inner hero-type-halo display text-[31vw] leading-[0.86] tracking-[0.005em] text-bevred md:text-[min(20vw,31svh)]"
          />
        </span>
        <span className="word-mask -mt-[0.02em] block">
          <AnimatedWord
            word="LIFE SCIENCES"
            baseDelay={0.32}
            reduce={reduce}
            className="word-inner hero-type-halo display whitespace-nowrap text-[13.6vw] leading-[0.86] text-bevred md:text-[min(12.8vw,20svh)]"
          />
        </span>
      </motion.div>

      {/* ───────── SIDE ELEMENTS (lg+): badge top-left, tagline top-right ───────── */}
      <motion.div style={{ opacity: sideOpacity }} className="absolute left-[4.5%] top-[128px] z-30 hidden lg:block">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
        >
          <IsoBadge size={150} reduce={reduce} />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity: sideOpacity }}
        className="absolute right-[4.5%] top-[140px] z-30 hidden max-w-[250px] text-right lg:block"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8, ease: EASE }}
        >
          <p className="text-[17px] font-semibold leading-snug text-bevnavy">
            Bridging Science, Language &amp; Global Healthcare.
          </p>
          <RotatingFocus reduce={reduce} align="end" />
        </motion.div>
      </motion.div>

      {/* ───────── FLOW ROW (below lg): badge + tagline + focus ───────── */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.7, ease: EASE }}
        className="relative z-30 mx-auto flex max-w-xl flex-wrap items-center justify-center gap-4 px-5 pb-10 pt-6 text-center md:absolute md:left-[4%] md:right-auto md:top-[118px] md:max-w-[220px] md:flex-col md:items-start md:gap-3 md:p-0 md:text-left lg:hidden"
      >
        <IsoBadge size={104} reduce={reduce} />
        <div className="md:hidden">
          <p className="max-w-[230px] text-left text-[16px] font-semibold leading-snug text-bevnavy">
            Bridging Science, Language &amp; Global Healthcare.
          </p>
        </div>
        <div className="w-full md:hidden">
          <RotatingFocus reduce={reduce} align="center" />
        </div>
      </motion.div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.7, ease: EASE }}
        className="absolute right-[4%] top-[130px] z-30 hidden max-w-[200px] text-right md:block lg:hidden"
      >
        <p className="text-[15px] font-semibold leading-snug text-bevnavy">
          Bridging Science, Language &amp; Global Healthcare.
        </p>
        <RotatingFocus reduce={reduce} align="end" />
      </motion.div>

      {/* Bottom fade into the Intro section's cream. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[8svh] bg-gradient-to-t from-cream to-transparent" />
    </section>
  )
}
