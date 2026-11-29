import { motion, useReducedMotion } from 'framer-motion'
import { Maximize2, Minimize2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { COLLAGE } from '../data/content'
import { Reveal } from './Reveal'

/**
 * Hand-built scattered image collage (inspired by the Vengeance UI
 * image-collage concept — scattered offsets + rotation, click to
 * expand/collapse with spring motion). No external component was
 * fetched or installed.
 *
 * Fixed states:
 * - Gathered = a real readable grid (3×2 desktop, 2×3 tablet, 1 column
 *   mobile), never a single centred pile.
 * - Every caption is a solid navy bar overlaid on its own image
 *   (z-10, white text), so overlapping cards can never hide it.
 * - Scattered offsets shrink on small screens, so nothing clips or
 *   overflows horizontally below 480px.
 */
export default function ImageCollage() {
  const [expanded, setExpanded] = useState(false)
  const reduce = useReducedMotion()
  const [vw, setVw] = useState(() => (typeof window === 'undefined' ? 1280 : window.innerWidth))

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Scattered offsets (up to ±170px) would push 300px cards off a 390px
  // screen — scale them down on small viewports.
  const scale = vw < 480 ? 0.4 : vw < 640 ? 0.58 : vw < 1024 ? 0.8 : 1

  const toggle = () => setExpanded((v) => !v)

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
              onClick={toggle}
              aria-expanded={expanded}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-bold text-ink transition hover:border-teal hover:text-teal"
            >
              {expanded ? <Minimize2 className="h-4 w-4" aria-hidden /> : <Maximize2 className="h-4 w-4" aria-hidden />}
              {expanded ? 'Scatter the images' : 'Gather the images'}
            </button>
          </Reveal>
        </div>

        {expanded ? (
          /* Gathered state: readable grid, one caption per image, no overlap. */
          <div
            className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            role="group"
            aria-label="Scientific image collage — gathered grid"
          >
            {COLLAGE.map((img, i) => (
              <motion.figure
                key={img.src}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 120, damping: 18, delay: i * 0.04 }}
                className="relative w-full"
              >
                <button
                  type="button"
                  onClick={toggle}
                  className="group block w-full text-left"
                  aria-label={`${img.label} — scatter collage`}
                >
                  <span className="relative block overflow-hidden rounded-xl shadow-[0_28px_60px_-24px_rgba(16,36,58,0.55)] ring-1 ring-black/10">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      width={600}
                      height={400}
                      className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-navy/90 px-3 py-2.5 text-[12px] font-bold tracking-wide text-white">
                      <span>{img.label}</span>
                      <span className="text-white/70">0{i + 1} / 06</span>
                    </figcaption>
                  </span>
                </button>
              </motion.figure>
            ))}
          </div>
        ) : (
          /* Scattered state: artistic offsets, captions on a solid bar. */
          <div
            className="relative mx-auto mt-14 h-[460px] max-w-4xl min-[480px]:h-[540px] sm:h-[620px]"
            role="group"
            aria-label="Scientific image collage"
          >
            {COLLAGE.map((img, i) => {
              const isCenter = i === 0
              return (
                <motion.figure
                  key={img.src}
                  className="absolute left-1/2 top-1/2 w-[200px] min-[480px]:w-[240px] sm:w-[300px]"
                  style={{ zIndex: isCenter ? 10 : 5 + i }}
                  initial={false}
                  animate={
                    reduce
                      ? { x: '-50%', y: '-50%', rotate: 0 }
                      : {
                          x: `calc(-50% + ${Math.round(img.x * scale)}px)`,
                          y: `calc(-50% + ${Math.round(img.y * scale)}px)`,
                          rotate: img.rotate,
                          scale: 1,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                  whileHover={reduce ? undefined : { scale: 1.04, rotate: 0, zIndex: 20 }}
                >
                  <button
                    type="button"
                    onClick={toggle}
                    className="group block w-full text-left"
                    aria-label={`${img.label} — gather collage`}
                  >
                    <span className="relative block overflow-hidden rounded-xl shadow-[0_28px_60px_-24px_rgba(16,36,58,0.55)] ring-1 ring-black/10">
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        width={600}
                        height={400}
                        className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <figcaption className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-navy/90 px-3 py-2.5 text-[12px] font-bold tracking-wide text-white">
                        <span>{img.label}</span>
                        <span className="text-white/70">0{i + 1} / 06</span>
                      </figcaption>
                    </span>
                  </button>
                </motion.figure>
              )
            })}
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-teal/10 blur-3xl" aria-hidden />
          </div>
        )}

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
