import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { IMG } from '../../data/content'
import { WordRise } from '../Reveal'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} aria-labelledby="hero-heading" className="relative flex min-h-svh items-end overflow-hidden bg-navy">
      <motion.div style={{ y }} className="absolute inset-0" aria-hidden>
        <motion.img
          src={IMG.hero}
          alt=""
          fetchPriority="high"
          initial={reduce ? false : { scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/78 to-navy/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-40 sm:px-8">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center gap-3 text-[12px] font-bold tracking-[0.2em] text-white/80"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4 text-teal" aria-hidden /> ISO 9001:2015 CERTIFIED
          </span>
          <span className="hidden sm:inline">LIFE SCIENCE · MEDICAL TRANSLATION · LOCALIZATION</span>
        </motion.p>

        <h1
          id="hero-heading"
          className="display mt-7 max-w-4xl text-[2.9rem] font-extrabold text-white sm:text-6xl lg:text-[4.6rem]"
        >
          <WordRise text="Bridging Science," />
          <br />
          <WordRise text="Language &" delayStep={0.09} />
          <br />
          <span className="text-teal">
            <WordRise text="Global Healthcare." delayStep={0.09} />
          </span>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/80"
        >
          Empowering life sciences and healthcare organizations with accurate, reliable and
          specialized language solutions.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-[15px] font-bold text-white transition hover:bg-blue"
          >
            Explore Our Services <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-[15px] font-bold text-white transition hover:border-white hover:bg-white/10"
          >
            Contact Our Experts
          </Link>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/70"
        >
          <span>
            <strong className="font-display text-lg font-extrabold text-white">100</strong> languages
          </span>
          <span>
            <strong className="font-display text-lg font-extrabold text-white">24×7</strong> global coordination
          </span>
          <span>
            <strong className="font-display text-lg font-extrabold text-white">3 hrs</strong> free-quote reply
          </span>
          <span className="ml-auto hidden items-center gap-2 md:inline-flex">
            Scroll <ArrowDown className="h-4 w-4 animate-bounce text-teal" aria-hidden />
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}
