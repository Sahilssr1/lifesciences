import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { IMG } from '../../data/content'

/** Royal Bev hero — Somya content only. Full viewport (100svh), still
 * photographic composition on textured cream, NO video, NO CTA button
 * in the hero viewport. Two lines of giant SOLID red Anton type
 * "SOMYA" / "LIFE SCIENCES" (no mask/distress — the .distress no-op
 * rule stands) with a tall lab photograph dead centre, overlapping
 * IN FRONT of both lines, cropped by the bottom edge.
 *
 * HEADLINE GEOMETRY (measured from the real Anton latin woff2 with
 * fontTools — cap height 0.859em, glyph bottom = baseline, yMin ≈ 0;
 * hhea ascent 1.176em / descent 0.329em, so with line-height 0.88 the
 * baseline sits 0.8635em below the line-box top):
 * - SOMYA font-size F = min(23vw, 24rem); section pt = 100px, so the
 *   SOMYA glyph bottom = 100 + 0.8635 × F px from the section top:
 *     1920px: F=384 → glyph bottom 432px (43.2svh at 999px height)
 *     1440px: F=331 → glyph bottom 386px (42.9svh at 900px height)
 *     1024px: F=236 → glyph bottom 303px (39.5svh at 768px height)
 *   (Validated: at top 34svh the photo overlapped the glyph bottom by
 *   ~92px at 1920px = 28% of the 333px cap height — exactly the
 *   ~25–30% QA saw on O/M/Y. So ~40svh would STILL overlap by ~32px
 *   at 1920×999 and is not used.)
 * - Photo top is therefore a HEIGHT-INDEPENDENT px calc, not svh:
 *   top = 116px + 19.86vw (= glyph bottom + 16px clearance) below the
 *   1669px cap, and a fixed 448px above it (F caps at 384px there, so
 *   glyph bottom stays 432px → 448px = 16px clearance). Guaranteed
 *   ≥16px clearance below the lowest SOMYA glyph at every viewport
 *   height. The photo still sits in the line-2 gap (LIFE ends 716 /
 *   SCIENCES starts 1204 at 1920px, photo 740–1180), so no letter of
 *   either line is covered — the vertical overlap with line 2 is
 *   inside the gap, by design.
 * - Photo width var(--hero-photo-w) = min(24vw, 440px) on desktop
 *   (22.9% of 1920px).
 * - NOTE: show/hide of the two line-2 variants is done on plain
 *   wrapper divs, NOT on .word-mask elements: .word-mask is unlayered
 *   CSS (display: inline-block) which beats Tailwind's layered
 *   `hidden`/`lg:grid` utilities in the cascade.
 *
 * CROP (fix 2026-11-29 round 2): on md+ the photo is ABSOLUTELY
 * positioned with top calc(116px + 19.86vw) — 448px fixed above the
 * 1669px width cap — and bottom -180px, so it deterministically
 * extends 180px past the hero's bottom edge and is cropped by the
 * section's overflow-hidden — the previous flex/percentage
 * (h-[calc(100%+160px)]) approach was not provably cropping. The
 * section is exactly 100svh at md+ (no bottom padding), and the next
 * section (Intro) now starts with only ~32px top padding, so there is
 * no empty cream band between the cropped photo and "A small team in
 * Delhi". Line 2 is SPLIT at lg+ ("LIFE" right-aligned left half,
 * "SCIENCES" left-aligned right half, each padded by half the photo
 * width + 24px); below lg a single centred "LIFE SCIENCES" line is
 * used instead (mobile layout).
 *
 * Circular red badge mid-left and navy tagline mid-right sit BESIDE
 * the photo below the type lines. Their top is NOT a bare 62% of
 * the section height: 62% is height-fragile — at 1024x497 it is
 * 308px while the line-2 glyph bottom is ~386px, so the badge
 * covered LIFE's "L" and the tagline printed across SCIENCES
 * (QA 2026-11-29; 1919x999 passed only because 62% = 619px vs a
 * 587px line-2 bottom). Top is now max(62%, line-2 glyph bottom +
 * 24px) via the .hero-side rule in index.css: at 1920x999 it is
 * still exactly 619px, and everywhere else it is floored below
 * the headline. Badge says "ISO / 17100:2015" — ISO 17100:2015
 * confirmed current by the user 2026-11-29.
 *
 * RESPONSIVE MODES (fix 2026-11-29 — 1024px overlap): the absolute
 * desktop composition (photo + badge + tagline absolutely
 * positioned) applies ONLY when the viewport is both wide
 * (>=1280px) and tall (>=800px) enough for the 170px badge to fit
 * below the floored top (worst case 1920px: top 611 + 170 = 781
 * <= 800). Below that — width <1280 OR height <800 — an
 * unlayered media query in index.css restacks the hero in normal
 * flow: section height auto, photo relative below the headline,
 * badge/tagline hidden, and the flow row (badge + tagline +
 * rotator, normally mobile-only) shown instead. In flow mode
 * nothing is absolutely positioned, so no element can overlap the
 * headline at any width or height. The 1919px layout is untouched
 * (1920x999 is desktop mode: badge top still 619px, photo top
 * still 16px below the SOMYA baseline).
 *
 * HERO ANIMATION (added 2026-11-29, nothing else changed — same
 * wording, size, position, photo and geometry):
 * - Per-letter clip reveal: every headline letter rises from its
 *   .word-mask (staggered ~0.045s, ~0.8–1.2s total), tagline fades/
 *   slides in after it, badge pops in. Letters are inline-block
 *   spans inside the static .word-inner, so glyph positions and the
 *   measured geometry above are unchanged.
 * - Rotating focus line under the tagline: cycles the three existing
 *   verified hero-variant phrases — "Clinical Trials", "Regulatory",
 *   "Medical Devices" — every 3s, fade/slide swap. No new claims.
 * - Background blur animation: 3 large soft blurred blobs (brand
 *   red, navy, soft rose — Royal Bev palette only, 0.14–0.16 opacity,
 *   blur 60–80px) drift slowly behind all hero content (z-0,
 *   pointer-events none), 19–26s loops, alternate directions.
 * - Ken Burns: the existing lab photo slowly zooms 1.0 → 1.06 over
 *   20s, alternating (inside its overflow-hidden frame).
 * - No video is generated or fetched (video generation is regionally
 *   blocked for this account — 403, never retried); motion comes from
 *   the existing photo + blobs + text only. A video background would
 *   need a real video file supplied by the user.
 * - prefers-reduced-motion: ALL hero animation off — letters, blobs,
 *   Ken Burns and the rotator render static (first phrase), full text
 *   visible immediately on load. */
const FOCUS_WORDS = ['Clinical Trials', 'Regulatory', 'Medical Devices'] as const
const LETTER_EASE = [0.22, 1, 0.36, 1] as const

/** One word rendered as per-letter rising spans inside a static
 * .word-inner (the .word-mask parent clips the rise). Letters are
 * inline-block spans from a map — no whitespace nodes between them,
 * so glyph positions are identical to the plain word. */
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
      {word.split('').map((letter, i) => (
        <motion.span
          key={`${letter}-${i}`}
          initial={reduce ? false : { y: '110%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: baseDelay + i * 0.045, ease: LETTER_EASE }}
          className="inline-block will-change-transform"
        >
          {letter}
        </motion.span>
      ))}
    </span>
  )
}

/** Rotating focus line: cycles the three existing verified hero-variant
 * phrases under the tagline. Static (first phrase) when the user
 * prefers reduced motion. `align` controls the row alignment. */
function RotatingFocus({ reduce, align }: { reduce: boolean; align: 'end' | 'center' }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % FOCUS_WORDS.length), 3000)
    return () => window.clearInterval(id)
  }, [reduce])

  return (
    <div
      className={`mt-3 flex items-center gap-2 text-[14px] font-bold uppercase tracking-[0.18em] text-bevred ${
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

export default function Hero() {
  const reduce = useReducedMotion() ?? false

  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-section relative flex min-h-svh flex-col overflow-hidden bg-cream pt-[100px] md:h-svh"
    >
      <h1 id="hero-heading" className="sr-only">
        Somya Life Sciences — Bridging Science, Language &amp; Global Healthcare
      </h1>

      {/* Animated blurred background blobs — Royal Bev palette only,
          behind all hero content (z-0, pointer-events none). Static
          when the user prefers reduced motion. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <motion.div
          animate={reduce ? undefined : { x: [0, 48, -24, 0], y: [0, -36, 24, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-[8%] top-[4%] h-[42vw] w-[42vw] rounded-full bg-bevred opacity-[0.16] blur-[70px]"
        />
        <motion.div
          animate={reduce ? undefined : { x: [0, -40, 28, 0], y: [0, 32, -20, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-[6%] bottom-[-12%] h-[36vw] w-[36vw] rounded-full bg-bevnavy opacity-[0.14] blur-[80px]"
        />
        <motion.div
          animate={reduce ? undefined : { x: [0, 32, -16, 0], y: [0, -24, 16, 0] }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[52%] top-[42%] h-[30vw] w-[30vw] rounded-full bg-[#E7A6AC] opacity-[0.14] blur-[60px]"
        />
      </div>

      {/* Giant solid red type, centred. */}
      <div aria-hidden className="pointer-events-none relative z-0 select-none px-2 text-center">
        <p className="word-mask block">
          <AnimatedWord
            word="SOMYA"
            baseDelay={0.15}
            reduce={reduce}
            className="word-inner display text-[clamp(5rem,23vw,24rem)] leading-[0.88] text-bevred"
          />
        </p>

        {/* Line 2, lg+: split around the centre-photo gap. */}
        <div className="-mt-[0.06em] hidden lg:block">
          <div className="grid grid-cols-2">
            <span className="word-mask justify-self-end pr-[calc(var(--hero-photo-w)/2+24px)]">
              <AnimatedWord
                word="LIFE"
                baseDelay={0.3}
                reduce={reduce}
                className="word-inner display whitespace-nowrap text-[clamp(2.6rem,9vw,11.5rem)] leading-[0.88] text-bevred"
              />
            </span>
            <span className="word-mask justify-self-start pl-[calc(var(--hero-photo-w)/2+24px)]">
              <AnimatedWord
                word="SCIENCES"
                baseDelay={0.3}
                reduce={reduce}
                className="word-inner display whitespace-nowrap text-[clamp(2.6rem,9vw,11.5rem)] leading-[0.88] text-bevred"
              />
            </span>
          </div>
        </div>

        {/* Line 2, below lg: single centred line (split cannot fit). */}
        <div className="-mt-[0.06em] lg:hidden">
          <span className="word-mask block">
            <span className="word-inner display whitespace-nowrap text-[clamp(2.6rem,12.4vw,11.5rem)] leading-[0.88] text-bevred">
              <AnimatedWord word="LIFE" baseDelay={0.3} reduce={reduce} className="inline-block" />
              {' '}
              <AnimatedWord word="SCIENCES" baseDelay={0.45} reduce={reduce} className="inline-block" />
            </span>
          </span>
        </div>
      </div>

      {/* Circular red badge, mid-left, beside the photo below the type. */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.7, rotate: -12 }}
        animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="hero-badge hero-side absolute left-[4%] z-20 hidden h-[170px] w-[170px] items-center justify-center rounded-full bg-bevred text-center text-creamtext shadow-xl md:flex lg:left-[7%]"
      >
        <p className="display px-4 text-[1.35rem] leading-[1.1]">
          ISO
          <br />
          17100:2015
        </p>
      </motion.div>

      {/* Navy tagline + rotating focus line, mid-right, beside the photo. */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.7 }}
        className="hero-tagline hero-side absolute right-[4%] z-20 hidden max-w-[240px] text-right md:block lg:right-[7%] lg:max-w-[280px]"
      >
        <p className="text-[19px] font-semibold leading-snug text-bevnavy">
          Bridging Science, Language &amp; Global Healthcare.
        </p>
        <RotatingFocus reduce={reduce} align="end" />
      </motion.div>

      {/* Tall centre photograph, IN FRONT of both type lines in
          desktop-tall mode (md+, width >=1280px AND height >=800px):
          absolutely positioned, top calc(116px + 19.86vw) — 448px
          fixed above the 1669px width cap — bottom -180px: starts
          16px BELOW the SOMYA baseline (measured, see header
          comment — ~40svh would still overlap by ~32px at 1920×999),
          extends 180px past the hero's bottom edge and is cropped
          by the section's overflow-hidden. Below that mode the
          index.css media query restacks it in normal flow below the
          headline (relative, no overlap). Mobile: in-flow below the
          type (flex-1, -mt pulls it up over the type). */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="hero-photo relative z-10 mx-auto -mt-[clamp(6rem,14vw,13rem)] w-[var(--hero-photo-w)] min-h-0 flex-1 md:absolute md:bottom-[-180px] md:left-1/2 md:top-[calc(116px+19.86vw)] md:mt-0 md:w-[var(--hero-photo-w)] md:flex-none md:-translate-x-1/2 min-[1669px]:top-[448px]"
      >
        <div className="hero-photo-frame h-[52svh] min-h-[380px] overflow-hidden border-2 border-bevnavy shadow-[0_40px_80px_-30px_rgba(22,35,85,0.5)] sm:h-[58svh] md:h-full md:min-h-0">
          <motion.img
            src={IMG.hero}
            alt="Scientist working in a laboratory"
            fetchPriority="high"
            width={1400}
            height={1800}
            animate={reduce ? undefined : { scale: [1, 1.06] }}
            transition={{ duration: 20, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            className="h-full w-full object-cover"
          />
        </div>
      </motion.div>

      {/* Mobile tagline + badge + rotating focus, below the image.
          Also the flow row for every viewport below the desktop-tall
          mode (see index.css): there the absolute badge/tagline are
          hidden and this row carries them in normal flow, so nothing
          can overlap the headline. */}
      <div className="hero-flow-row relative z-20 mx-auto flex max-w-xl flex-wrap items-center justify-center gap-4 px-5 pb-8 pt-6 text-center md:hidden">
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-bevred text-center text-creamtext">
          <span className="display px-2 text-[11px] leading-tight">
            ISO
            <br />
            17100:2015
          </span>
        </span>
        <p className="max-w-[220px] text-left text-[16px] font-semibold leading-snug text-bevnavy">
          Bridging Science, Language &amp; Global Healthcare.
        </p>
        <div className="w-full">
          <RotatingFocus reduce={reduce} align="center" />
        </div>
      </div>
    </section>
  )
}
