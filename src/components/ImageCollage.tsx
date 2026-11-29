import { motion, useReducedMotion } from 'framer-motion'
import { Maximize2, Minimize2 } from 'lucide-react'
import { useState } from 'react'
import { COLLAGE } from '../data/content'
import { Reveal } from './Reveal'

/**
 * Hand-built scattered image collage (inspired by the Vengeance UI
 * image-collage concept — scattered offsets + rotation, click to
 * expand/collapse with spring motion). No external component was
 * fetched or installed.
 */
export default function ImageCollage() {
  const [expanded, setExpanded] = useState(false)
  const reduce = useReducedMotion()

  return (
    <section aria-labelledby="collage-heading" className="overflow-hidden bg-soft py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow text-blue">D — Visual story</p>
            <h2
              id="collage-heading"
              className="display mt-4 max-w-2xl text-4xl font-extrabold text-ink sm:text-5xl"
            >
              Science, seen from the inside.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-muted">
              Laboratories, trials, diagnostics and the people behind them — the world Somya
              translates every day. Tap the collage to gather the images, tap again to scatter
              them.
            </p>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-bold text-ink transition hover:border-teal hover:text-teal"
            >
              {expanded ? <Minimize2 className="h-4 w-4" aria-hidden /> : <Maximize2 className="h-4 w-4" aria-hidden />}
              {expanded ? 'Scatter the images' : 'Gather the images'}
            </button>
          </Reveal>
        </div>

        {/* Desktop / tablet: scattered collage. Mobile: stacked, still springy. */}
        <div className="relative mx-auto mt-14 h-[560px] max-w-4xl sm:h-[620px]" role="group" aria-label="Scientific image collage">
          {COLLAGE.map((img, i) => {
            const isCenter = i === 0
            return (
              <motion.figure
                key={img.src}
                className="absolute left-1/2 top-1/2 w-[240px] sm:w-[300px]"
                style={{ zIndex: isCenter ? 10 : 5 + i }}
                initial={false}
                animate={
                  reduce
                    ? { x: '-50%', y: '-50%', rotate: 0 }
                    : expanded
                      ? { x: '-50%', y: '-50%', rotate: 0, scale: 0.92 }
                      : { x: `calc(-50% + ${img.x}px)`, y: `calc(-50% + ${img.y}px)`, rotate: img.rotate, scale: 1 }
                }
                transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                whileHover={reduce ? undefined : { scale: 1.04, rotate: 0, zIndex: 20 }}
              >
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  className="group block w-full text-left"
                  aria-label={`${img.label} — ${expanded ? 'scatter' : 'gather'} collage`}
                >
                  <span className="block overflow-hidden rounded-xl shadow-[0_28px_60px_-24px_rgba(16,36,58,0.55)] ring-1 ring-black/10">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      width={600}
                      height={400}
                      className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </span>
                  <figcaption className="mt-2.5 flex items-center justify-between px-1 text-[12px] font-bold tracking-wide text-ink">
                    <span>{img.label}</span>
                    <span className="text-muted">0{i + 1} / 06</span>
                  </figcaption>
                </button>
              </motion.figure>
            )
          })}
          <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-teal/10 blur-3xl" aria-hidden />
        </div>

        <Reveal className="mt-4">
          <p className="text-center text-sm text-muted">
            Medical research · Clinical trials · Laboratory environments · Biotechnology ·
            Pharmaceutical research · Healthcare professionals
          </p>
        </Reveal>
      </div>
    </section>
  )
}
