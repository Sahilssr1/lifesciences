import { motion, useReducedMotion } from 'framer-motion'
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
 * Circular red "ISO CERTIFIED" badge mid-left and navy tagline
 * mid-right sit at 62% height, BESIDE the photo below the type
 * lines (previously 38–40%, where the widened SOMYA line now
 * reaches). No number on the badge: the logo says ISO 17100:2015,
 * site text says ISO 9001:2015 — which is current is unconfirmed. */
export default function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) => ({
    initial: reduce ? false : { y: '110%', opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col overflow-hidden bg-cream pt-[100px] md:h-svh"
    >
      <h1 id="hero-heading" className="sr-only">
        Somya Life Sciences — Bridging Science, Language &amp; Global Healthcare
      </h1>

      {/* Giant solid red type, centred. */}
      <div aria-hidden className="pointer-events-none relative z-0 select-none px-2 text-center">
        <p className="word-mask block">
          <motion.span
            {...rise(0.15)}
            className="word-inner display text-[clamp(5rem,23vw,24rem)] leading-[0.88] text-bevred"
          >
            SOMYA
          </motion.span>
        </p>

        {/* Line 2, lg+: split around the centre-photo gap. */}
        <div className="-mt-[0.06em] hidden lg:block">
          <div className="grid grid-cols-2">
            <span className="word-mask justify-self-end pr-[calc(var(--hero-photo-w)/2+24px)]">
              <motion.span
                {...rise(0.3)}
                className="word-inner display whitespace-nowrap text-[clamp(2.6rem,9vw,11.5rem)] leading-[0.88] text-bevred"
              >
                LIFE
              </motion.span>
            </span>
            <span className="word-mask justify-self-start pl-[calc(var(--hero-photo-w)/2+24px)]">
              <motion.span
                {...rise(0.3)}
                className="word-inner display whitespace-nowrap text-[clamp(2.6rem,9vw,11.5rem)] leading-[0.88] text-bevred"
              >
                SCIENCES
              </motion.span>
            </span>
          </div>
        </div>

        {/* Line 2, below lg: single centred line (split cannot fit). */}
        <div className="-mt-[0.06em] lg:hidden">
          <span className="word-mask block">
            <motion.span
              {...rise(0.3)}
              className="word-inner display whitespace-nowrap text-[clamp(2.6rem,12.4vw,11.5rem)] leading-[0.88] text-bevred"
            >
              LIFE SCIENCES
            </motion.span>
          </span>
        </div>
      </div>

      {/* Circular red badge, mid-left, beside the photo below the type. */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.7, rotate: -12 }}
        animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-[4%] top-[62%] z-20 hidden h-[170px] w-[170px] items-center justify-center rounded-full bg-bevred text-center text-creamtext shadow-xl md:flex lg:left-[7%]"
      >
        <p className="display px-4 text-[1.35rem] leading-[1.1]">
          ISO
          <br />
          CERTIFIED
        </p>
      </motion.div>

      {/* Navy tagline, mid-right, beside the photo below the type. */}
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.7 }}
        className="absolute right-[4%] top-[62%] z-20 hidden max-w-[240px] text-right text-[19px] font-semibold leading-snug text-bevnavy md:block lg:right-[7%] lg:max-w-[280px]"
      >
        Bridging Science, Language &amp; Global Healthcare.
      </motion.p>

      {/* Tall centre photograph, IN FRONT of both type lines.
          Mobile: in-flow below the type (flex-1, -mt pulls it up over
          the type). Desktop (md+): absolutely positioned, top
          calc(116px + 19.86vw) — 448px fixed above the 1669px width
          cap — bottom -180px: starts 16px BELOW the SOMYA baseline
          (measured, see header comment — ~40svh would still overlap
          by ~32px at 1920×999), extends 180px past the hero's bottom
          edge and is cropped by the section's overflow-hidden. */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto -mt-[clamp(6rem,14vw,13rem)] w-[var(--hero-photo-w)] min-h-0 flex-1 md:absolute md:bottom-[-180px] md:left-1/2 md:top-[calc(116px+19.86vw)] md:mt-0 md:w-[var(--hero-photo-w)] md:flex-none md:-translate-x-1/2 min-[1669px]:top-[448px]"
      >
        <div className="h-[52svh] min-h-[380px] overflow-hidden border-2 border-bevnavy shadow-[0_40px_80px_-30px_rgba(22,35,85,0.5)] sm:h-[58svh] md:h-full md:min-h-0">
          <img
            src={IMG.hero}
            alt="Scientist working in a laboratory"
            fetchPriority="high"
            width={1400}
            height={1800}
            className="h-full w-full object-cover"
          />
        </div>
      </motion.div>

      {/* Mobile tagline + badge, below the image. */}
      <div className="relative z-20 mx-auto flex max-w-xl flex-wrap items-center justify-center gap-4 px-5 pb-8 pt-6 text-center md:hidden">
        <span className="flex h-24 w-24 items-center justify-center rounded-full bg-bevred text-center text-creamtext">
          <span className="display px-2 text-sm leading-tight">ISO CERTIFIED</span>
        </span>
        <p className="max-w-[220px] text-left text-[16px] font-semibold leading-snug text-bevnavy">
          Bridging Science, Language &amp; Global Healthcare.
        </p>
      </div>
    </section>
  )
}
