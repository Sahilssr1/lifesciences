import { motion, useReducedMotion } from 'framer-motion'
import { COLLAGE } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHead } from './Royal'

/** Visual Story — Royal Bev "Media & News" language, Somya has NO news
 * so no articles are invented: the existing 6 collage images as
 * fanned, tilted, red-bordered portrait cards (~4:5, ~10-12px red
 * border, red caption band bottom third with existing label + number
 * 01/06–06/06), centre upright, sides rotated ±10-15°, overlapping. */
const ROTATES = [-12, 10, -6, 8, -13, 11]
const YOFF = [0, 48, 16, 56, 8, 40]

export default function ImageCollage() {
  const reduce = useReducedMotion()

  return (
    <section aria-labelledby="collage-heading" className="overflow-hidden bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHead script="The work, up close" title="Visual Story" />
            <span id="collage-heading" className="sr-only">
              Visual Story
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-bevnavy/80">
              Laboratories, trials, diagnostics and the people behind them — the world Somya
              translates every day.
            </p>
          </Reveal>
        </div>

        <div
          className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 lg:gap-5"
          role="group"
          aria-label="Scientific image collage"
        >
          {COLLAGE.map((img, i) => (
            <motion.figure
              key={img.src}
              className="relative"
              style={{ marginTop: YOFF[i], zIndex: 5 + i }}
              initial={false}
              animate={reduce ? { opacity: 1, rotate: 0 } : { opacity: 1, rotate: ROTATES[i] }}
              transition={{ type: 'spring', stiffness: 90, damping: 16, delay: i * 0.04 }}
              whileHover={reduce ? undefined : { scale: 1.04, rotate: 0, zIndex: 20 }}
            >
              <span className="relative block overflow-hidden border-[10px] border-bevred bg-bevred shadow-[0_28px_60px_-24px_rgba(22,35,85,0.55)]">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width={600}
                  height={750}
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex min-h-[33%] flex-col justify-end gap-1 bg-bevred px-4 pb-3 pt-6 text-creamtext">
                  <span className="font-display text-lg uppercase leading-tight tracking-wide sm:text-xl">
                    {img.label}
                  </span>
                  <span className="text-xs font-bold tracking-[0.2em] text-creamtext/70">
                    0{i + 1} / 06
                  </span>
                </figcaption>
              </span>
            </motion.figure>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="text-center text-sm font-semibold text-bevnavy/70">
            Medical research · Clinical trials · Laboratory environments · Biotechnology ·
            Pharmaceutical research · Healthcare professionals
          </p>
        </Reveal>
      </div>
    </section>
  )
}
