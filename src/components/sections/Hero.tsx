import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { IMG } from '../../data/content'

/** HERO — redesign 2026-11-29, Royal Bev composition (design reference
 * only; every word is Somya's).
 *
 * COMPOSITION (what Royal Bev does, translated):
 * - Two lines of giant solid red Anton type — "SOMYA" / "LIFE SCIENCES"
 *   — centred on textured cream.
 * - A cut-out still-life dead centre IN FRONT of both lines, grounded
 *   at the bottom edge, its tallest element (the volumetric flask
 *   neck) breaking out above line 1 the way Royal Bev's splash does.
 *   The photo (Unsplash, free licence — flasks on a white sweep) is
 *   multiply-blended and edge-masked, so its white studio sweep drops
 *   out and the glass reads as a cut-out sitting in the cream scene;
 *   the red letters show through the clear glass like refraction.
 *   No frame, no border box — the old bordered rectangle is gone.
 * - "Splash" layer: soft bubbles rising out of the flask necks.
 * - Circular navy ISO 17100:2015 badge top-left (rotating ring text),
 *   navy tagline + rotating focus line top-right (lg+). Below lg both
 *   move into a flow row under the image so nothing collides.
 *
 * MOTION (Framer Motion, transform/opacity only):
 * - Per-letter clip reveal on the headline (staggered).
 * - Still-life rises in with a blur-to-sharp settle, then floats.
 * - Scroll: type drifts down slower than the page, still-life zooms
 *   1 → 1.08 and lifts — layered parallax depth.
 * - Pointer parallax (fine pointers only): layers shift by depth.
 * - prefers-reduced-motion: everything static, all text visible. */

const FOCUS_WORDS = ['Clinical Trials', 'Regulatory', 'Medical Devices'] as const
const EASE = [0.22, 1, 0.36, 1] as const

const CUTOUT_FILTER = 'brightness(1.04) contrast(1.06) saturate(1.12) url(#hero-cutout)'
const STILL_SRCSET = [600, 900, 1300].map((w) => `${IMG.heroStill}&w=${w} ${w}w`).join(', ')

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

/** One rising bubble out of a flask neck (CSS keyframes, compositor-only). */
const BUBBLES = [
  { left: '25.5%', top: '3%', s: 14, d: 0, t: 6.5 },
  { left: '27%', top: '8%', s: 8, d: 1.8, t: 5.5 },
  { left: '24.5%', top: '11%', s: 6, d: 3.1, t: 7 },
  { left: '71%', top: '24%', s: 12, d: 0.9, t: 6 },
  { left: '74%', top: '27%', s: 7, d: 2.6, t: 5.2 },
  { left: '68%', top: '28%', s: 5, d: 4, t: 6.8 },
  { left: '55%', top: '42%', s: 9, d: 1.3, t: 5.8 },
]

function StillLayer({
  ghost = false,
  reduce,
  x,
  y,
  scale,
}: {
  ghost?: boolean
  reduce: boolean
  x: MotionValue<number>
  y: MotionValue<number>
  scale: MotionValue<number>
}) {
  return (
    <motion.div
      style={{ x, y, scale }}
      className={`absolute inset-0 z-10 origin-bottom ${ghost ? 'mix-blend-multiply' : ''}`}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 90, scale: 1.06, filter: 'blur(14px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        transition={{ delay: 0.35, duration: 1.4, ease: EASE }}
        className="h-full w-full"
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.8 }}
          className="h-full w-full will-change-transform"
        >
          <img
            src={`${IMG.heroStill}&w=900`}
            srcSet={STILL_SRCSET}
            sizes="(min-width: 768px) 44vw, 92vw"
            alt={ghost ? '' : 'Laboratory glassware — a volumetric flask and two Erlenmeyer flasks holding blue, green and red solutions'}
            aria-hidden={ghost || undefined}
            width={900}
            height={1255}
            fetchPriority="high"
            decoding="async"
            // The cut-out filter is INLINE, not in index.css: in the built
            // site the CSS is an external file, and some Chromium/Edge
            // builds resolve url(#hero-cutout) against that stylesheet's
            // URL instead of the page — the filter is then silently
            // skipped and the photo's white backdrop shows as a box.
            // Inline styles always resolve against the document.
            style={ghost ? undefined : { filter: CUTOUT_FILTER }}
            className={`${ghost ? 'hero-still-ghost' : 'hero-still-img'} h-full w-full object-cover object-[50%_20%]`}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion() ?? false
  const ref = useRef<HTMLElement>(null)

  // Scroll parallax: type sinks slowly, still-life zooms and lifts.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const typeY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140])
  const stillY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])
  const stillScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08])
  const sideOpacity = useTransform(scrollYProgress, [0, 0.45], [1, reduce ? 1 : 0])

  // Pointer parallax (fine pointers only), spring-smoothed.
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const px = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.6 })
  const py = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.6 })
  const stillPX = useTransform(px, (v) => v * 0.6)
  const stillPY = useTransform(py, (v) => v * 0.4)
  const stillCombinedY = useTransform([stillY, stillPY] as MotionValue<number>[], ([a, b]: number[]) => a + b)

  useEffect(() => {
    if (reduce) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2 * 14)
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2 * 10)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, rawX, rawY])

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="hero relative isolate flex flex-col overflow-hidden bg-cream pt-[100px] md:h-svh md:min-h-[620px]"
    >
      <h1 id="hero-heading" className="sr-only">
        Somya Life Sciences — Bridging Science, Language &amp; Global Healthcare
      </h1>

      {/* Studio light: warm key light behind the still-life, faint navy
          falloff at the corners, soft brand-red bloom low-left. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_62%_at_50%_58%,rgba(255,253,246,0.9),rgba(233,231,220,0)_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_90%_at_50%_40%,rgba(233,231,220,0)_55%,rgba(22,35,85,0.10))]" />
        <motion.div
          animate={reduce ? undefined : { x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-[10%] bottom-[-18%] h-[40vw] w-[40vw] rounded-full bg-bevred opacity-[0.10] blur-[90px]"
        />
        <motion.div
          animate={reduce ? undefined : { x: [0, -36, 24, 0], y: [0, 26, -18, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-[8%] top-[6%] h-[34vw] w-[34vw] rounded-full bg-bevnavy opacity-[0.08] blur-[100px]"
        />
      </div>

      {/* ───────── TYPE (in FRONT of the still-life, 2026-11-29) ─────────
          The flasks used to sit in front and hid "SCIEN" on desktop; the
          brand name must always read in full, so the type now paints
          above the glass (z-20) with a faint cream halo (.hero-type-halo)
          where the red letters cross the red flask. */}
      <motion.div
        aria-hidden
        style={{ y: typeY }}
        translate="no"
        className="hero-type notranslate pointer-events-none relative z-20 flex select-none flex-col items-center px-2 text-center md:absolute md:inset-x-0 md:top-[100px] md:bottom-[9svh] md:justify-center"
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

      {/* Cut-out filter: turns the photo's white studio sweep into
          transparency (alpha = 7.8 − 3·(R+G+B), clamped — anything lighter than ~87% grey drops out), so the glass
          and liquid sit OPAQUE in front of the red type while clear
          glass stays partly see-through and the table shadows/colour
          caustics survive as a natural contact shadow. */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="hero-cutout" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -3 -3 -3 0 7.8"
            result="cut"
          />
          {/* Keep the source's own transparency, so the not-yet-loaded
              image never renders as an opaque black box. */}
          <feComposite in="cut" in2="SourceGraphic" operator="in" />
        </filter>
      </svg>

      {/* ───────── STILL-LIFE (in front of the type) ─────────
          Positioning box carries NO transform (left is computed from the
          height instead of translate-x) so it never isolates blending:
          - ghost layer: the whole photo, mix-blend-multiply — keeps the
            clear-glass outlines and table shadows over the red type;
          - cut-out layer: #hero-cutout on top — opaque liquid + glass.
          Both use one image URL (one download). */}
      <div className="hero-still pointer-events-none relative mx-auto -mt-[36vw] aspect-[900/1100] w-[min(92vw,480px)] md:absolute md:bottom-[-6svh] md:left-[calc(50%-min(78svh,54vw)*0.40909)] md:mt-0 md:h-[min(78svh,54vw)] md:w-auto">
        <StillLayer ghost reduce={reduce} x={stillPX} y={stillCombinedY} scale={stillScale} />
        <StillLayer reduce={reduce} x={stillPX} y={stillCombinedY} scale={stillScale} />
      </div>

      {/* Soft contact shadow grounding the glass on the cream. */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[2svh] left-1/2 z-[5] hidden h-[7svh] w-[min(38vw,520px)] -translate-x-1/2 rounded-[50%] bg-bevnavy/20 blur-2xl md:block"
      />

      {/* ───────── SPLASH LAYER: bubbles rising from the flask necks ───────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 z-20 hidden aspect-[900/1100] -translate-x-1/2 md:bottom-[-6svh] md:block md:h-[min(78svh,54vw)]"
      >
        {!reduce &&
          BUBBLES.map((b, i) => (
            <span
              key={i}
              className="hero-bubble absolute rounded-full border border-white/70 bg-[radial-gradient(circle_at_32%_30%,rgba(255,255,255,0.95),rgba(255,255,255,0.15)_55%,rgba(22,35,85,0.12))] shadow-[inset_0_-1px_2px_rgba(22,35,85,0.25)]"
              style={{
                left: b.left,
                top: b.top,
                width: b.s,
                height: b.s,
                animationDelay: `${b.d}s`,
                animationDuration: `${b.t}s`,
              }}
            />
          ))}

      </div>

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
