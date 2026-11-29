import { motion, useReducedMotion } from 'framer-motion'
import { IMG } from '../../data/content'

/** Royal Bev hero — Somya content only. Full viewport (100svh), still
 * photographic composition on textured cream, NO video, NO CTA button
 * in the hero viewport. Two lines of giant solid red type
 * "SOMYA" / "LIFE SCIENCES" with a tall lab photograph dead centre,
 * overlapping IN FRONT of both lines, cropped by the bottom edge.
 * Circular red "ISO CERTIFIED" badge mid-left (no number: the logo
 * says ISO 17100:2015, site text says ISO 9001:2015 — which is current
 * is unconfirmed). Navy tagline mid-right. */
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

      {/* Giant solid red type, centred, spanning ~75-85% width.
          Cropping at the edges on smaller widths is acceptable. */}
      <div aria-hidden className="pointer-events-none relative z-0 select-none px-2 text-center">
        <p className="word-mask block">
          <motion.span
            {...rise(0.15)}
            className="word-inner display text-[clamp(5rem,20vw,19rem)] leading-[0.88] text-bevred"
          >
            SOMYA
          </motion.span>
        </p>
        <p className="word-mask -mt-[0.06em] block">
          <motion.span
            {...rise(0.3)}
            className="word-inner display whitespace-nowrap text-[clamp(2.6rem,12.4vw,11.5rem)] leading-[0.88] text-bevred"
          >
            LIFE SCIENCES
          </motion.span>
        </p>
      </div>

      {/* Circular red badge, mid-left. */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.7, rotate: -12 }}
        animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-[4%] top-[38%] z-20 hidden h-[170px] w-[170px] items-center justify-center rounded-full bg-bevred text-center text-creamtext shadow-xl md:flex lg:left-[7%]"
      >
        <p className="display px-4 text-[1.35rem] leading-[1.1]">
          ISO
          <br />
          CERTIFIED
        </p>
      </motion.div>

      {/* Navy tagline, mid-right. */}
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.7 }}
        className="absolute right-[4%] top-[40%] z-20 hidden max-w-[240px] text-right text-[19px] font-semibold leading-snug text-bevnavy md:block lg:right-[7%] lg:max-w-[280px]"
      >
        Bridging Science, Language &amp; Global Healthcare.
      </motion.p>

      {/* Tall centre photograph, IN FRONT of both type lines,
          ~60% viewport height, cropped by the bottom edge. */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto -mt-[clamp(6rem,14vw,13rem)] w-[min(78vw,560px)] min-h-0 flex-1"
      >
        <div className="h-[52svh] min-h-[380px] overflow-hidden shadow-[0_40px_80px_-30px_rgba(22,35,85,0.5)] ring-1 ring-black/10 sm:h-[58svh] md:h-[calc(100%+160px)] md:min-h-0">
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
