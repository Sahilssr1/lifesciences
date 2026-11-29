import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { IMG } from '../../data/content'
import { Reveal } from '../Reveal'
import { SectionHead } from '../Royal'

/** About intro — Royal Bev "OUR COMPANY". Script eyebrow is Somya's
 * own line ("A small team in Delhi"), huge heading, intro body copy,
 * red ABOUT button → /about, large lab image overlapping the text on
 * the right. */
export default function Intro({ showAboutButton = true }: { showAboutButton?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 40, reduce ? 0 : -40])

  // FIX 2026-11-29 round 2: top padding was py-20 sm:py-28 — the
  // 112px top padding read as a ~120px empty cream band between the
  // hero's cropped photo and "A small team in Delhi". The section now
  // starts immediately below the hero (32–40px top padding).
  return (
    <section id="intro" aria-labelledby="intro-heading" className="bg-cream pb-20 pt-8 sm:pb-28 sm:pt-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHead
                script="A small team in Delhi"
                title="Our Company"
              />
              <span id="intro-heading" className="sr-only">
                Our Company
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-bevnavy/85">
                Somya Life Sciences began with a simple problem: people could not understand
                each other, and in healthcare that misunderstanding matters most. Through our
                dedication to LifeScience documents Translation practice —{' '}
                <strong className="font-bold text-bevnavy">ISO 17100:2015 Certified</strong> —
                Somya Life Science is helping life sciences and healthcare companies reach the
                global market, providing localization and life science translation services that
                back their endeavours, from clinical trials to product launch.
              </p>
              <p className="mt-5 max-w-2xl leading-relaxed text-bevnavy/85">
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
              <blockquote className="mt-9 border-l-[3px] border-bevred pl-5">
                <p className="font-display text-xl font-normal uppercase leading-snug tracking-wide text-bevnavy sm:text-2xl">
                  “All acts of communication are acts of translation.”
                </p>
                <cite className="mt-2 block text-sm font-bold not-italic text-bevnavy/70">
                  — George Steiner
                </cite>
              </blockquote>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-bevnavy/75">
                This wonderful quote is the crux of all our business activities — an assurance
                that we give our best shot every time.
              </p>
              {showAboutButton && (
                <Link to="/about" className="btn btn-red-on-cream mt-8">
                  About Somya
                </Link>
              )}
            </Reveal>
          </div>

          <div ref={ref} className="relative lg:col-span-5">
            <motion.div style={{ y }} className="relative">
              <Reveal>
                <div className="overflow-hidden border-2 border-bevnavy">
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
              <div className="absolute -bottom-8 -left-4 hidden w-56 overflow-hidden border-4 border-cream shadow-xl sm:block lg:-left-10">
                <img
                  src={IMG.introSmall}
                  alt="Researcher looking through a microscope"
                  loading="lazy"
                  width={600}
                  height={400}
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
              <div className="absolute -top-5 right-4 border-2 border-bevred bg-bevnavy px-5 py-4 text-creamtext shadow-xl">
                <p className="font-display text-2xl">100</p>
                <p className="text-xs font-bold tracking-wide text-creamtext/70">
                  LANGUAGES, HUMAN-GENERATED
                </p>
              </div>
            </motion.div>
            <p className="mt-12 text-sm leading-relaxed text-bevnavy/75 lg:pl-2">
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
