import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { EXPERTISE } from '../../data/content'
import { Reveal } from '../Reveal'

/** Interactive editorial panels — one open at a time, image on the right. */
export default function Expertise() {
  const [openId, setOpenId] = useState(EXPERTISE[0].id)
  const open = EXPERTISE.find((e) => e.id === openId) ?? EXPERTISE[0]

  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="bg-coal dark:bg-coaldark py-24 text-white sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow text-amber">C — Our expertise</p>
            <h2
              id="expertise-heading"
              className="display mt-4 max-w-2xl text-4xl font-extrabold sm:text-5xl"
            >
              Seven fields. One promise: nothing lost in translation.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-white/70">
              We provide translation services for diverse LifeScience areas including
              biotechnology, food processing, pharmaceuticals and biomedicine — for
              pharmaceutical, biotech, bio-pharmaceutical, clinical trials, regulatory, contract
              research, manufacturing, diagnostic and medical device organizations.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="divide-y divide-white/12 border-y border-white/12" role="list">
              {EXPERTISE.map((item) => {
                const isOpen = item.id === openId
                return (
                  <div key={item.id} role="listitem">
                    <button
                      type="button"
                      onClick={() => setOpenId(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-5 py-5 text-left transition hover:bg-white/[0.04]"
                    >
                      <span className={`font-display text-sm font-bold ${isOpen ? 'text-amber' : 'text-white/40'}`}>
                        {item.no}
                      </span>
                      <span className={`flex-1 font-display text-xl font-bold sm:text-2xl ${isOpen ? 'text-white' : 'text-white/85'}`}>
                        {item.title}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                          isOpen ? 'rotate-45 border-honey bg-honey text-white' : 'border-white/25 text-white/70'
                        }`}
                      >
                        <Plus className="h-4 w-4" aria-hidden />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden lg:hidden"
                        >
                          <ExpertiseDetail item={open} compact />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
            {/* Balances the left column under the accordion (previously a
                large empty navy area): verified facts only, plus the
                project link that also sits in the detail panel. */}
            <div className="mt-8 border-t border-white/12 pt-6">
              <p className="text-sm font-bold tracking-wide text-amber">ISO 9001:2015 CERTIFIED</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">
                Up to 100 languages, with native-speaker review on every project — and a free
                quote within 3 hours.
              </p>
              <a
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-amber transition hover:text-white"
              >
                Discuss a clinical trials project <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="hidden lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={open.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <ExpertiseDetail item={open} />
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ExpertiseDetail({ item, compact = false }: { item: (typeof EXPERTISE)[number]; compact?: boolean }) {
  return (
    <div className={compact ? 'pb-6 pl-9 pr-1' : ''}>
      <div className="overflow-hidden rounded-2xl">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          width={1200}
          height={800}
          className="aspect-[3/2] w-full object-cover"
        />
      </div>
      <p className="mt-5 font-display text-lg font-bold leading-snug text-white">{item.short}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-white/70">{item.body}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {item.docs.map((d) => (
          <li
            key={d}
            className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/80"
          >
            {d}
          </li>
        ))}
      </ul>
      <a
        href="/contact"
        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber transition hover:text-white"
      >
        Discuss a {item.title.toLowerCase()} project <ArrowUpRight className="h-4 w-4" aria-hidden />
      </a>
    </div>
  )
}
