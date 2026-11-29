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
 * - Scattered = ALSO a real layout, not a pile: a 3-column grid whose
 *   cells are staggered with different margin-tops (layout, not
 *   transform) and small rotations (-6° to +6°). Because the stagger is
 *   margin, grid rows grow to fit it — cards can never overlap, so no
 *   card can ever cover another card's caption or number strip.
 *   Each caption + its 01/06–06/06 number live inside the same
 *   figcaption on the same image, so the pairing always travels
 *   together in both states.
 * - Every caption is a solid pine bar overlaid on its own image
 *   (z-10, white text).
 * - Scattered offsets shrink on small screens; below 640px the grid
 *   is 2 columns, still staggered, never a pile.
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

  // Stagger is layout (margin-top), so it can never cause overlap — but
  // keep it modest on small screens so the collage does not get too tall.
  const scale = vw < 480 ? 0.4 : vw < 640 ? 0.55 : vw < 1024 ? 0.75 : 1

  // Per-image scatter layout, in COLLAGE order:
  // Laboratory research, Clinical research, Diagnostics,
  // Healthcare professionals, Patient care, Biotechnology.
  // marginTop staggers each column/row; rotate stays within ±6°.
  const SCATTER = [
    { margin: 0, rotate: -6 },
    { margin: 64, rotate: 5 },
    { margin: 32, rotate: -4 },
    { margin: 56, rotate: 4 },
    { margin: 8, rotate: -5 },
    { margin: 72, rotate: 6 },
  ]

  const toggle = () => setExpanded((v) => !v)

  return (
    <section aria-labelledby="collage-heading" className="overflow-hidden bg-paper dark:bg-pine py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow text-pinedeep dark:text-teallight">D — Visual story</p>
            <h2
              id="collage-heading"
              className="display mt-4 max-w-2xl text-4xl font-extrabold text-ink dark:text-minttext sm:text-5xl"
            >
              The work, up close.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-slate-600 dark:text-sage">
              Laboratories, trials, diagnostics and the people behind them — the world Somya
              translates every day. Tap the collage to gather the images, tap again to scatter
              them.
            </p>
            <button
              type="button"
              onClick={toggle}
              aria-expanded={expanded}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink/20 dark:border-white/15 px-5 py-2.5 text-sm font-bold text-ink dark:text-minttext transition hover:border-tealdeep hover:text-pinedeep dark:text-teallight"
            >
              {expanded ? <Minimize2 className="h-4 w-4" aria-hidden /> : <Maximize2 className="h-4 w-4" aria-hidden />}
              {expanded ? 'Scatter the images' : 'Gather the images'}
            </button>
          </Reveal>
        </div>

        {expanded ? (
          /* Gathered state: readable grid, one caption per image, no overlap. */
          <div
            className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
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
                    <figcaption className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-pine dark:bg-pinedark/90 px-3 py-2.5 text-[12px] font-bold tracking-wide text-white">
                      <span>{img.label}</span>
                      <span className="text-white/70">0{i + 1} / 06</span>
                    </figcaption>
                  </span>
                </button>
              </motion.figure>
            ))}
          </div>
        ) : (
          /* Scattered state: staggered 3-column grid (2 columns <640px).
             Stagger via margin-top, so rows grow to fit and cards never
             overlap — every caption stays fully legible. */
          <div
            className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 lg:gap-7"
            role="group"
            aria-label="Scientific image collage — scattered"
          >
            {COLLAGE.map((img, i) => {
              const pos = SCATTER[i]
              return (
                <motion.figure
                  key={img.src}
                  className="relative w-full"
                  style={{ marginTop: Math.round(pos.margin * scale), zIndex: 5 + i }}
                  initial={false}
                  animate={reduce ? { opacity: 1, rotate: 0 } : { opacity: 1, rotate: pos.rotate }}
                  transition={{ type: 'spring', stiffness: 90, damping: 16, delay: i * 0.04 }}
                  whileHover={reduce ? undefined : { scale: 1.03, rotate: 0, zIndex: 20 }}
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
                      <figcaption className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-pine dark:bg-pinedark/90 px-3 py-2.5 text-[12px] font-bold tracking-wide text-white">
                        <span>{img.label}</span>
                        <span className="text-white/70">0{i + 1} / 06</span>
                      </figcaption>
                    </span>
                  </button>
                </motion.figure>
              )
            })}
          </div>
        )}

        <Reveal className="mt-4">
          <p className="text-center text-sm text-slate-600 dark:text-sage">
            Medical research · Clinical trials · Laboratory environments · Biotechnology ·
            Pharmaceutical research · Healthcare professionals
          </p>
        </Reveal>
      </div>
    </section>
  )
}
