import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Quote } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { IMG } from '../../data/content'
import { Reveal } from '../Reveal'

export default function Intro() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 40, reduce ? 0 : -40])

  return (
    <section id="intro" aria-labelledby="intro-heading" className="bg-paper dark:bg-pine py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-pinedeep dark:text-teallight">B — Who we are</p>
              <h2
                id="intro-heading"
                className="display mt-4 text-4xl font-extrabold text-ink dark:text-minttext sm:text-5xl lg:text-[3.4rem]"
              >
                A small team in Delhi. A language for every lab.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-sage">
                Somya Life Sciences began with a simple problem: people could not understand each other, and in healthcare that misunderstanding matters most. Through our dedication to LifeScience documents Translation practice —{' '}
                <strong className="font-semibold text-ink dark:text-minttext">ISO 9001:2015 Certified</strong> —
                Somya Life Science is helping life sciences and healthcare companies reach the
                global market, providing localization and life science translation services that
                back their endeavours, from clinical trials to product launch.
              </p>
              <p className="mt-5 max-w-2xl leading-relaxed text-slate-600 dark:text-sage">
                In this era of life in the fast lane, the value of time has often been taken for
                granted. It is the essence of time — and the need for medical translation — that
                is the driving force of our functioning at Somya Translators Pvt. Ltd., where
                deadlines are never missed. We intend to keep this growth consistent through our
                translation quality system and cost-effective services, and through a distinct
                approach to translation risk management. Gaining new clients is not our main
                priority; retaining positive relationships with all our existing clients is.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <blockquote className="mt-9 border-l-[3px] border-tealdeep pl-5">
                <Quote className="h-5 w-5 text-pinedeep dark:text-teallight" aria-hidden />
                <p className="mt-2 font-display text-xl font-bold leading-snug text-ink dark:text-minttext">
                  “All acts of communication are acts of translation.”
                </p>
                <cite className="mt-2 block text-sm font-semibold not-italic text-slate-600 dark:text-sage">
                  — George Steiner
                </cite>
              </blockquote>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-600 dark:text-sage">
                This wonderful quote is the crux of all our business activities — an assurance
                that we give our best shot every time.
              </p>
              <Link
                to="/about"
                className="mt-7 inline-flex items-center gap-2 font-display text-[15px] font-bold text-pinedeep dark:text-teallight transition hover:text-pinedeep dark:text-teallight"
              >
                Read more about Somya <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>

          <div ref={ref} className="relative lg:col-span-5">
            <motion.div style={{ y }} className="relative">
              <Reveal>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={IMG.intro}
                    alt="Healthcare professional reviewing medical information on a tablet"
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </Reveal>
              <div className="absolute -bottom-8 -left-4 hidden w-56 overflow-hidden rounded-xl border-4 border-soft shadow-xl sm:block lg:-left-10">
                <img
                  src={IMG.introSmall}
                  alt="Researcher looking through a microscope"
                  loading="lazy"
                  width={600}
                  height={400}
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
              <div className="absolute -top-5 right-4 rounded-xl bg-pine dark:bg-pinedark px-5 py-4 text-white shadow-xl">
                <p className="font-display text-2xl font-extrabold">100</p>
                <p className="text-xs font-semibold tracking-wide text-white/70">
                  LANGUAGES, HUMAN-GENERATED
                </p>
              </div>
            </motion.div>
            <p className="mt-12 text-sm leading-relaxed text-slate-600 dark:text-sage lg:pl-2">
              Translation review is done with the assistance and expertise of the best
              professionals, along with the proficiency of native speakers of the target
              language, for each project undertaken.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
