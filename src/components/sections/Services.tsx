import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORISED, SERVICES } from '../../data/content'
import { Reveal } from '../Reveal'

const GROUPS = ['Documents', 'Spoken & Sound', 'Digital & Design'] as const

export default function Services() {
  const [openId, setOpenId] = useState(SERVICES[0].id)
  const [group, setGroup] = useState<(typeof GROUPS)[number] | 'All'>('All')
  const open = SERVICES.find((s) => s.id === openId) ?? SERVICES[0]
  const visible = group === 'All' ? SERVICES : SERVICES.filter((s) => s.group === group)

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-white dark:bg-pinecard py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow text-pinedeep dark:text-teallight">E — Our services</p>
          <h2
            id="services-heading"
            className="display mt-4 max-w-3xl text-4xl font-extrabold text-ink dark:text-minttext sm:text-5xl"
          >
            Nine ways we carry your words.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-600 dark:text-sage">
            Customer satisfaction is the target we have always hit — and intend to keep hitting. Quality and affordability rarely go together; that is where we come in. Here is what we do:
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter services by type">
            {(['All', ...GROUPS] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                aria-pressed={group === g}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  group === g ? 'bg-pine dark:bg-pinedark text-white' : 'border border-ink/15 dark:border-white/15 text-ink dark:text-minttext hover:border-tealdeep hover:text-pinedeep dark:text-teallight'
                }`}
              >
                {g === 'All' ? 'All services' : g}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <Reveal>
            <div className="divide-y divide-ink/10 dark:divide-white/10 border-y border-ink/10 dark:border-white/10">
              {visible.map((s) => {
                const isOpen = s.id === openId
                return (
                  <div key={s.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(s.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-4 py-4 text-left"
                    >
                      <span className={`font-display text-sm font-bold ${isOpen ? 'text-pinedeep dark:text-teallight' : 'text-slate-600 dark:text-sage'}`}>{s.no}</span>
                      <span className="flex-1">
                        <span className={`block font-display text-lg font-bold sm:text-xl ${isOpen ? 'text-pinedeep dark:text-teallight' : 'text-ink dark:text-minttext'}`}>
                          {s.title}
                        </span>
                        <span className="text-xs font-semibold tracking-wide text-slate-600 dark:text-sage">{s.group}</span>
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                          isOpen ? 'rotate-45 border-tealdeep bg-tealdeep text-white' : 'border-ink/20 dark:border-white/15 text-ink dark:text-minttext'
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
                          <ServiceDetail service={open} compact />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-600 dark:text-sage">
              <strong className="text-ink dark:text-minttext">Also categorised:</strong> {CATEGORISED.join(' · ')}.
            </p>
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
                <ServiceDetail service={open} />
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ServiceDetail({ service, compact = false }: { service: (typeof SERVICES)[number]; compact?: boolean }) {
  return (
    <div className={compact ? 'pb-6 pl-8 pr-1' : ''}>
      <div className="overflow-hidden rounded-2xl">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          width={1200}
          height={800}
          className="aspect-[16/10] w-full object-cover"
        />
      </div>
      <p className="mt-5 leading-relaxed text-slate-600 dark:text-sage">{service.body}</p>
      <ul className="mt-5 space-y-2.5">
        {service.points.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-[15px] font-medium text-ink dark:text-minttext">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-pinedeep dark:text-teallight" aria-hidden /> {p}
          </li>
        ))}
      </ul>
      <Link
        to="/contact"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-pine dark:bg-pinedark px-5 py-2.5 text-sm font-bold text-white transition hover:bg-pinedeep"
      >
        Get a free quote <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  )
}
