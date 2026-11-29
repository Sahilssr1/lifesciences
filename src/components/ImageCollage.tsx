import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { COLLAGE } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHead } from './Royal'

/** Visual Story — Skiper53 "ExpandOnHover vertical" (HoverExpand_002),
 * HAND-BUILT with the already-installed Framer Motion. The Skiper
 * component source was NOT fetched, downloaded or installed and the
 * shadcn add command from that page was NOT run. Attribution to
 * Skiper UI is required for the free version — see README and the
 * footer credit ("Hover-expand gallery inspired by Skiper UI —
 * skiper53", https://skiper-ui.com/v1/skiper53).
 *
 * Behaviour: 6 columns in a row on desktop; hovering (or focusing)
 * one expands it with a smooth spring (flex-grow 4 vs 1) while the
 * others contract. The expanded panel shows its image + red caption
 * band (label + code 01/06–06/06); collapsed panels show a slim
 * image strip + a vertical label so all 6 stay identifiable. On
 * mobile (<768px) there is no hover — tap a panel to expand it (tap
 * another to switch), first panel expanded by default, single column
 * that cannot overflow horizontally. With prefers-reduced-motion
 * there is no expand animation: all panels equal width, full
 * captions visible. Same 6 existing collage images + labels + codes
 * as before — no images swapped (the PATIENT CARE / HEALTHCARE
 * PROFESSIONALS label mismatch still awaits the user's call). Alt
 * texts were corrected 2026-11-29 to describe what each image
 * actually shows (03 virus model, 05 hands on a laptop with a
 * stethoscope, 06 anatomical heart model) — labels unchanged. */
export default function ImageCollage() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)

  const grow = (i: number) => (reduce ? 1 : active === i ? 4 : 1)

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
            <p className="mt-2 text-sm font-bold text-bevred">
              Hover a panel to expand it — tap on touch screens.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div
            className="mt-14 flex h-[560px] flex-col gap-2 md:h-[600px] md:flex-row md:gap-3"
            role="group"
            aria-label="Scientific image gallery — hover or tap a panel to expand it"
            onMouseLeave={() => {
              if (!reduce) setActive(0)
            }}
          >
            {COLLAGE.map((img, i) => {
              const isActive = reduce || active === i
              const code = `0${i + 1} / 06`
              return (
                <motion.figure
                  key={img.src}
                  role="button"
                  tabIndex={0}
                  aria-expanded={active === i}
                  aria-label={`${img.label}, image ${i + 1} of 6 — activate to expand`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActive(i)
                    }
                  }}
                  className="relative min-h-0 min-w-0 basis-0 cursor-pointer overflow-hidden border-2 border-bevred bg-bevred focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bevred"
                  initial={false}
                  animate={{ flexGrow: grow(i) }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 170, damping: 26 }
                  }
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    width={600}
                    height={750}
                    className="absolute inset-0 h-full w-full object-cover"
                    draggable={false}
                  />

                  {/* Expanded caption band — full label + code. */}
                  <motion.figcaption
                    className="absolute inset-x-0 bottom-0 flex min-h-[86px] flex-col justify-end gap-1 bg-bevred px-4 pb-3 pt-6 text-creamtext"
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.25 }}
                  >
                    <span className="font-display text-lg uppercase leading-tight tracking-wide sm:text-xl">
                      {img.label}
                    </span>
                    <span className="text-xs font-bold tracking-[0.2em] text-creamtext/70">
                      {code}
                    </span>
                  </motion.figcaption>

                  {/* Collapsed label — vertical strip on desktop, horizontal strip on mobile. */}
                  {!reduce && (
                    <>
                      <motion.span
                        aria-hidden
                        className="absolute bottom-0 left-0 top-0 hidden w-11 items-center justify-center bg-bevred md:flex"
                        initial={false}
                        animate={{ opacity: isActive ? 0 : 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <span className="font-display text-sm uppercase tracking-[0.2em] text-creamtext [writing-mode:vertical-rl]">
                          {code} · {img.label}
                        </span>
                      </motion.span>
                      <motion.span
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 flex h-12 items-center gap-2 bg-bevred px-4 md:hidden"
                        initial={false}
                        animate={{ opacity: isActive ? 0 : 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <span className="truncate font-display text-sm uppercase tracking-wide text-creamtext">
                          {img.label}
                        </span>
                        <span className="ml-auto shrink-0 text-xs font-bold tracking-[0.2em] text-creamtext/70">
                          {code}
                        </span>
                      </motion.span>
                    </>
                  )}
                </motion.figure>
              )
            })}
          </div>
        </Reveal>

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
