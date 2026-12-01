import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { EXPERTISE } from '../../data/content'
import { Reveal } from '../Reveal'
import { Rings, SectionHead } from '../Royal'

/** Expertise — "Seven Fields", blue band.
 * 2026-12-01: an ACCORDION. Each field is a row with its number, title
 * and script tagline as a button; opening it reveals the 2-sentence
 * description, document chips and the "Discuss a … project" link.
 * The first field starts open; opening one closes the others (clicking
 * the open one collapses it). Height animates with Framer Motion;
 * prefers-reduced-motion: instant. Accessible: real <button>s with
 * aria-expanded / aria-controls, panels are labelled regions. */
const EASE = [0.22, 1, 0.36, 1] as const

export default function Expertise() {
  const [open, setOpen] = useState(0)
  const reduce = useReducedMotion()
  const uid = useId()

  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="relative overflow-hidden bg-bevred py-16 text-creamtext sm:py-20">
      <Rings />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHead onRed script="One promise: nothing lost in translation." title="Seven Fields" />
            <span id="expertise-heading" className="sr-only">
              Seven Fields
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-creamtext/85">
              We provide translation services for diverse LifeScience areas including biotechnology, food processing,
              pharmaceuticals and biomedicine — for pharmaceutical, biotech, bio-pharmaceutical, clinical trials,
              regulatory, contract research, manufacturing, diagnostic and medical device organizations.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 space-y-3 sm:mt-12">
          {EXPERTISE.map((item, i) => {
            const isOpen = open === i
            const btnId = `${uid}-btn-${i}`
            const panelId = `${uid}-panel-${i}`
            return (
              <Reveal key={item.id} delay={Math.min(i * 0.04, 0.24)}>
                <article
                  className={`border-2 transition-colors duration-300 ${
                    isOpen ? 'border-creamtext bg-creamtext/[0.06]' : 'border-creamtext/45 hover:border-creamtext'
                  }`}
                >
                  <h3 className="m-0">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-5 text-left sm:gap-8 sm:px-8 sm:py-6"
                    >
                      <span className="display text-[clamp(1.8rem,3.4vw,2.8rem)] leading-none text-creamtext/85">{item.no}</span>
                      <span className="min-w-0">
                        <span className="display block text-[clamp(1.3rem,2.6vw,2.1rem)] text-creamtext" style={{ lineHeight: 1.08 }}>
                          {item.title}
                        </span>
                        <span className="script mt-0.5 block text-[1.15rem] leading-tight text-creamtext/80 sm:text-[1.35rem]">
                          {item.short}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-creamtext transition-[background-color,color] duration-300 sm:h-12 sm:w-12 ${
                          isOpen ? 'bg-creamtext text-bevred' : 'text-creamtext group-hover:bg-creamtext/15'
                        }`}
                      >
                        <Plus
                          className={`h-5 w-5 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                          strokeWidth={2.5}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-5 border-t-2 border-creamtext/25 px-5 pb-7 pt-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
                          <div>
                            <p className="max-w-3xl text-[15px] leading-relaxed text-creamtext/90">{item.body}</p>
                            <ul className="mt-4 flex flex-wrap gap-2">
                              {item.docs.map((d) => (
                                <li key={d} className="border-2 border-creamtext px-3 py-1.5 text-xs font-bold text-creamtext">
                                  {d}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <a
                            href="/contact"
                            className="inline-flex items-center gap-2 self-end font-display text-sm uppercase tracking-wide text-creamtext underline-offset-4 hover:text-bevnavy hover:underline"
                          >
                            Discuss a {item.title.toLowerCase()} project <ArrowUpRight className="h-4 w-4" aria-hidden />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-10">
          <p className="font-display text-lg uppercase tracking-wide">ISO 17100:2015 Certified</p>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-creamtext/85">
            Up to 100 languages, with native-speaker review on every project — and a free quote within 3 hours.
          </p>
        </div>
      </div>
    </section>
  )
}
