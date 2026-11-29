import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BadgeCheck, Clock, Globe2, UserCheck } from 'lucide-react'
import { IMG } from '../../data/content'
import { Reveal } from '../Reveal'

/** About intro — "OUR COMPANY" (redesign 2026-11-29). Somya copy only,
 * unchanged; the /about button and the showAboutButton prop are kept.
 *
 * LEFT: Caveat eyebrow with a hand-drawn underline that draws in,
 * per-letter clip reveal on the heading, lead copy with an animated
 * red highlight under "ISO 17100:2015 Certified", pull-quote whose red
 * rule grows in.
 * RIGHT: tall arched portrait (clip-path wipe from the bottom, inner
 * image settles from 1.2x, scroll parallax) with an offset outline
 * arch for depth, a circular microscope inset that pops in, and a navy
 * stat card that counts 0 → 100.
 * BOTTOM: four bordered pillars built from claims already on the page /
 * in content.ts; colour-swap hover (navy fill, cream text).
 * prefers-reduced-motion: everything static and fully visible. */

const EASE = [0.22, 1, 0.36, 1] as const

const PILLARS = [
  { icon: BadgeCheck, title: 'ISO 17100:2015 Certified', body: 'A dedicated life-science document translation practice.' },
  { icon: Globe2, title: 'Up to 100 languages', body: '100% professional, human-generated translation.' },
  { icon: UserCheck, title: 'Native-speaker review', body: 'The best professionals and native speakers of the target language.' },
  { icon: Clock, title: 'Deadlines never missed', body: 'The essence of time drives how Somya Translators works.' },
] as const

function LetterRise({ text, className, delay = 0 }: { text: string; className: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <span className="word-mask">
      <span className={`word-inner ${className}`}>
        {text.split('').map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={reduce ? false : { y: '105%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: delay + i * 0.04, ease: EASE }}
          >
            {ch}
          </motion.span>
        ))}
      </span>
    </span>
  )
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, reduce, to])
  return <span ref={ref}>{val}</span>
}

export default function Intro({ showAboutButton = true }: { showAboutButton?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const frameY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 50, reduce ? 0 : -50])
  const imgY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -30, reduce ? 0 : 30])
  const insetY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 60, reduce ? 0 : -60])

  return (
    <section id="intro" aria-labelledby="intro-heading" className="relative overflow-hidden bg-cream pb-20 pt-8 sm:pb-28 sm:pt-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* ───────── LEFT: copy ───────── */}
          <div className="lg:col-span-7">
            <div className="relative inline-block">
              <p className="script text-[1.9rem] text-bevnavy sm:text-[2.4rem]">A small team in Delhi</p>
              <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-3 w-full">
                <motion.path
                  d="M3 9 C 60 3, 120 12, 180 6 S 270 4, 297 8"
                  fill="none"
                  stroke="#bb2a40"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5, ease: 'easeInOut' }}
                />
              </svg>
            </div>

            <h2 id="intro-heading" aria-label="Our Company" className="display mt-3 text-[clamp(3.4rem,9vw,7.5rem)] leading-[0.9]">
              <span aria-hidden>
                <LetterRise text="OUR" className="text-bevnavy" />{' '}
                <LetterRise text="COMPANY" className="text-bevred" delay={0.12} />
              </span>
            </h2>

            <Reveal delay={0.1}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bevnavy/85 sm:text-[1.2rem]">
                Somya Life Sciences began with a simple problem: people could not understand
                each other, and in healthcare that misunderstanding matters most. Through our
                dedication to LifeScience documents Translation practice —{' '}
                <motion.strong
                  className="bg-[linear-gradient(transparent_62%,rgba(187,42,64,0.28)_62%)] bg-no-repeat font-bold text-bevnavy"
                  initial={reduce ? false : { backgroundSize: '0% 100%' }}
                  whileInView={{ backgroundSize: '100% 100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
                  style={reduce ? { backgroundSize: '100% 100%' } : undefined}
                >
                  ISO 17100:2015 Certified
                </motion.strong>{' '}
                — Somya Life Science is helping life sciences and healthcare companies reach the
                global market, providing localization and life science translation services that
                back their endeavours, from clinical trials to product launch.
              </p>
              <p className="mt-5 max-w-2xl leading-relaxed text-bevnavy/75">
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
              <blockquote className="relative mt-10 pl-7">
                <motion.span
                  aria-hidden
                  className="absolute left-0 top-0 h-full w-[3px] origin-top bg-bevred"
                  initial={reduce ? false : { scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
                />
                <span aria-hidden className="display pointer-events-none absolute -top-9 left-5 select-none text-[5.5rem] leading-none text-bevred/15">
                  “
                </span>
                <p className="display relative text-[1.6rem] leading-[1.1] text-bevnavy sm:text-[2.1rem]">
                  “All acts of communication are acts of translation.”
                </p>
                <cite className="mt-3 block text-sm font-bold not-italic tracking-wide text-bevred">
                  — George Steiner
                </cite>
              </blockquote>
              <p className="mt-4 max-w-2xl pl-7 text-[15px] leading-relaxed text-bevnavy/75">
                This wonderful quote is the crux of all our business activities — an assurance
                that we give our best shot every time.
              </p>
              {showAboutButton && (
                <Link to="/about" className="btn btn-red-on-cream mt-9">
                  About Somya
                </Link>
              )}
            </Reveal>
          </div>

          {/* ───────── RIGHT: arched portrait composition ───────── */}
          <div ref={ref} className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
            <div className="relative">
            {/* In-view trigger lives on this UNCLIPPED wrapper: a child
                starting at clip-path inset(100%) has no visible area, so
                its own whileInView never fires. Children use variants. */}
            <motion.div
              style={{ y: frameY }}
              className="relative"
              initial={reduce ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
            >
              {/* Offset outline arch — depth layer behind the photo. */}
              <motion.div
                aria-hidden
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border-2 border-bevred sm:translate-x-6 sm:translate-y-6"
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.7 }}
              />

              {/* Arched photo, wipes up from the bottom. */}
              <motion.div
                className="relative aspect-[4/5] overflow-hidden rounded-t-full border-2 border-bevnavy bg-creamdark shadow-[0_40px_80px_-40px_rgba(22,35,85,0.55)]"
                variants={{
                  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
                  show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.3, ease: EASE } },
                }}
              >
                <motion.img
                  src={`${IMG.introPortrait}&w=900`}
                  srcSet={[600, 900, 1200].map((w) => `${IMG.introPortrait}&w=${w} ${w}w`).join(', ')}
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  alt="Scientist in safety glasses examining a flask of red solution in a laboratory"
                  loading="lazy"
                  decoding="async"
                  width={900}
                  height={1125}
                  style={{ y: imgY }}
                  variants={{
                    hidden: { scale: 1.2 },
                    show: { scale: 1.08, transition: { duration: 1.8, ease: EASE } },
                  }}
                  className="h-full w-full object-cover"
                />
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bevnavy/35 via-transparent to-transparent" />
              </motion.div>

              {/* Stat card, top-right, counts up. */}
              <motion.div
                className="absolute -right-2 top-[14%] border-2 border-bevred bg-bevnavy px-5 py-4 text-creamtext shadow-xl sm:-right-6"
                initial={reduce ? false : { opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
              >
                <p className="display text-[2.6rem] leading-none">
                  <CountUp to={100} />
                </p>
                <p className="mt-1 text-[11px] font-bold tracking-[0.14em] text-creamtext/75">
                  LANGUAGES,
                  <br />
                  HUMAN-GENERATED
                </p>
              </motion.div>
            </motion.div>

            {/* Circular microscope inset, bottom-left, faster parallax. */}
            <motion.div style={{ y: insetY }} className="absolute bottom-[4%] -left-3 z-10 sm:-left-10">
              <motion.div
                className="h-32 w-32 overflow-hidden rounded-full border-[6px] border-cream shadow-[0_20px_40px_-16px_rgba(22,35,85,0.6)] outline outline-2 outline-bevnavy sm:h-44 sm:w-44"
                initial={reduce ? false : { scale: 0.4, opacity: 0, rotate: -20 }}
                whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
              >
                <img
                  src={`${IMG.introInset}&w=400&h=400`}
                  alt="Researcher looking into a microscope"
                  loading="lazy"
                  decoding="async"
                  width={400}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </motion.div>
            </div>

            <Reveal delay={0.2}>
              <p className="mt-14 border-t-2 border-bevnavy/15 pt-5 text-sm leading-relaxed text-bevnavy/75">
                Translation review is done with the assistance and expertise of the best
                professionals, along with the proficiency of native speakers of the target
                language, for each project undertaken.
              </p>
            </Reveal>
          </div>
        </div>

        {/* ───────── PILLARS ───────── */}
        <ul className="mt-20 grid gap-4 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, body }, i) => (
            <motion.li
              key={title}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              className="group relative border-2 border-bevnavy bg-cream p-6 transition-colors duration-300 hover:bg-bevnavy"
            >
              <div className="flex items-start justify-between">
                <Icon aria-hidden className="h-8 w-8 text-bevred transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" strokeWidth={1.8} />
                <span className="display text-lg text-bevnavy/30 transition-colors group-hover:text-creamtext/40">
                  0{i + 1}
                </span>
              </div>
              <h3 className="display mt-6 text-[1.5rem] leading-tight text-bevnavy transition-colors group-hover:text-creamtext">
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-bevnavy/75 transition-colors group-hover:text-creamtext/80">
                {body}
              </p>
              <span aria-hidden className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-bevred transition-transform duration-500 group-hover:scale-x-100" />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
