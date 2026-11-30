import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Microscope } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import HeroScience, { type ScienceState } from '../HeroScience'

gsap.registerPlugin(ScrollTrigger)

/** HERO — "SOMYA LIFE SCIENCES" scientific redesign (2026-11-30).
 * Somya copy only; homepage hero only.
 *
 * LAYERS (back → front):
 *  1. Ice-blue / white gradient with soft blue + teal glows.
 *  2. Fine scientific grid (radially masked) + slow vertical light beams.
 *  3. HeroScience canvas: drifting cell particles with molecular
 *     connection lines, a 3D DNA double helix, two tumbling molecules.
 *  4. Transparent glass spheres (CSS) at three parallax depths.
 *  5. Content: ISO badge, oversized SOMYA / LIFE SCIENCES (split into
 *     characters), brand statement + rotating focus, two CTAs, scroll cue.
 *
 * MOTION — one GSAP context (cleaned up on unmount; Lenis already
 * forwards scroll to ScrollTrigger.update in lib/lenis.ts):
 *  Opening timeline: background + grid fade in → particles appear →
 *  SOMYA letters rise from a mask (staggered) → LIFE SCIENCES letters
 *  resolve from blur → DNA + molecules build in → statement, focus line,
 *  CTAs, spheres, badge and cue enter. A slow colour shimmer then sweeps
 *  SOMYA blue → teal → blue every few seconds.
 *  Scroll (scrubbed): headline scales down and drifts; canvas layers,
 *  spheres, grid and glows move at different parallax speeds; the
 *  background shifts from ice-blue toward aqua.
 * prefers-reduced-motion: no timeline, no scrub — everything shown. */

const BLUE = '#0866C6'
const TEAL = '#16B8B0'
const TEAL_DEEP = '#0E8F95' // AA-large contrast on ice blue
const FOCUS_WORDS = ['Clinical Trials', 'Regulatory', 'Medical Devices'] as const

function RotatingFocus({ reduce }: { reduce: boolean }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % FOCUS_WORDS.length), 3000)
    return () => window.clearInterval(id)
  }, [reduce])
  return (
    <div className="flex items-center justify-center gap-2 whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.2em] sm:text-[13px]" style={{ color: BLUE }}>
      <span className="text-bevnavy/55">Focus</span>
      <span className="relative inline-block min-w-[9ch] text-left">
        <AnimatePresence mode="wait">
          <motion.span
            key={FOCUS_WORDS[index]}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="inline-block border-b-2 pb-0.5"
            style={{ borderColor: TEAL }}
          >
            {FOCUS_WORDS[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  )
}

/** Circular ISO badge with rotating ring text. */
function IsoBadge({ size, reduce }: { size: number; reduce: boolean }) {
  return (
    <div
      className="group relative flex items-center justify-center rounded-full border-2 bg-white/70 text-bevnavy shadow-[0_18px_40px_-18px_rgba(8,102,198,0.45)] backdrop-blur-sm transition-transform duration-500 ease-out hover:scale-[1.06]"
      style={{ width: size, height: size, borderColor: BLUE }}
    >
      <svg viewBox="0 0 200 200" aria-hidden className={`absolute inset-0 h-full w-full ${reduce ? '' : 'hero-spin group-hover:[animation-duration:6s]'}`}>
        <defs>
          <path id="hero-badge-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text style={{ fontFamily: 'var(--font-body)', fontWeight: 800, fontSize: 15.5, letterSpacing: 3.2, fill: BLUE }}>
          <textPath href="#hero-badge-ring">CERTIFIED TRANSLATION • ISO 17100:2015 • </textPath>
        </text>
      </svg>
      <span
        className="relative flex h-[52%] w-[52%] flex-col items-center justify-center rounded-full text-white"
        style={{ background: `linear-gradient(135deg, ${BLUE}, ${TEAL})` }}
      >
        <span className="display leading-none" style={{ fontSize: size * 0.12 }}>
          ISO
        </span>
        <span className="display leading-none" style={{ fontSize: size * 0.1 }}>
          17100
        </span>
      </span>
    </div>
  )
}

const chars = (word: string, cls: string) =>
  word.split('').map((c, i) => (
    <span key={i} className={`${cls} inline-block will-change-transform`}>
      {c === ' ' ? ' ' : c}
    </span>
  ))

export default function Hero() {
  const reduce = useReducedMotion() ?? false
  const root = useRef<HTMLElement>(null)
  const science = useRef<ScienceState>({ intro: reduce ? 1 : 0, reveal: reduce ? 1 : 0, progress: 0 }).current

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    if (reduce) {
      Object.assign(science, { intro: 1, reveal: 1, progress: 0 })
      return
    }
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el)
      Object.assign(science, { intro: 0, reveal: 0, progress: 0 })

      // ── Opening sequence ──
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from(q('.hs-bg'), { opacity: 0, duration: 0.9, ease: 'power1.out' })
        .from(q('.hs-grid'), { opacity: 0, scale: 1.04, duration: 1.1 }, '<0.1')
        .to(science, { intro: 1, duration: 1.4, ease: 'power2.out' }, '<0.2')
        .from(q('.hs-somya'), { yPercent: 112, opacity: 0, rotate: 4, duration: 1.05, stagger: 0.07, ease: 'power4.out' }, '<0.15')
        .from(
          q('.hs-life'),
          { yPercent: 60, opacity: 0, filter: 'blur(10px)', duration: 0.9, stagger: 0.035 },
          '-=0.7',
        )
        .to(science, { reveal: 1, duration: 1.8, ease: 'power2.out' }, '-=0.6')
        .from(q('.hs-statement, .hs-focus, .hs-ctas, .hs-badge-row'), { y: 26, opacity: 0, duration: 0.85, stagger: 0.12 }, '-=1.5')
        .from(q('.hs-sphere'), { scale: 0.5, opacity: 0, duration: 1.2, stagger: 0.12, ease: 'back.out(1.6)' }, '<')
        .from(q('.hs-badge'), { scale: 0.6, opacity: 0, rotate: -25, duration: 0.9, ease: 'back.out(1.7)' }, '<0.2')
        .from(q('.hs-cue'), { opacity: 0, y: -10, duration: 0.6 }, '-=0.3')

      // ── Colour shimmer through SOMYA: blue → teal → blue, looping ──
      gsap
        .timeline({ repeat: -1, repeatDelay: 4.5, delay: tl.duration() + 0.6 })
        .to(q('.hs-somya'), { color: TEAL, duration: 0.55, stagger: 0.09, ease: 'sine.inOut' })
        .to(q('.hs-somya'), { color: BLUE, duration: 0.7, stagger: 0.09, ease: 'sine.inOut' }, 0.45)

      // ── Scroll: scrubbed parallax + scale ──
      const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 }
      gsap.to(q('.hs-headline'), { scale: 0.86, yPercent: 14, ease: 'none', scrollTrigger: st })
      gsap.to(q('.hs-support'), { y: 60, opacity: 0.2, ease: 'none', scrollTrigger: st })
      gsap.to(science, { progress: 1, ease: 'none', scrollTrigger: st })
      gsap.to(q('.hs-grid'), { yPercent: 10, ease: 'none', scrollTrigger: st })
      gsap.to(q('.hs-aqua'), { opacity: 1, ease: 'none', scrollTrigger: st })
      q('.hs-sphere').forEach((s) => {
        const d = Number((s as HTMLElement).dataset.depth || 1)
        gsap.to(s, { y: -160 * d, ease: 'none', scrollTrigger: st })
      })
    }, el)
    return () => ctx.revert()
  }, [reduce, science])

  return (
    <section
      ref={root}
      aria-labelledby="hero-heading"
      className="hero relative isolate flex min-h-svh flex-col items-center justify-center-safe overflow-hidden px-4 pb-16 pt-[104px] md:h-svh md:min-h-[640px]"
    >
      {/* 1 — gradient + glows; an aqua wash fades in with scroll */}
      <div aria-hidden className="hs-bg pointer-events-none absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#EAF6FC_55%,#e3f1f8_100%)]" />
        <div className="absolute -left-[12%] top-[8%] h-[46vw] w-[46vw] rounded-full bg-[#0866C6] opacity-[0.10] blur-[110px]" />
        <div className="absolute -right-[10%] bottom-[-8%] h-[42vw] w-[42vw] rounded-full bg-[#16B8B0] opacity-[0.14] blur-[110px]" />
        <div className="hs-aqua absolute inset-0 bg-[linear-gradient(180deg,rgba(22,184,176,0)_0%,rgba(22,184,176,0.12)_100%)] opacity-0" />
      </div>

      {/* 2 — grid + vertical light beams */}
      <div aria-hidden className="hs-grid hero-sci-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
        {[12, 31, 58, 77, 92].map((l, i) => (
          <span key={l} className="hero-beam" style={{ left: `${l}%`, animationDelay: `${i * 1.7}s` }} />
        ))}
      </div>

      {/* 3 — scientific canvas */}
      <HeroScience state={science} reduce={reduce} />

      {/* 4 — glass spheres at three depths */}
      <span aria-hidden data-depth="0.6" className="hs-sphere hero-glass-sphere left-[6%] top-[22%] h-[clamp(70px,9vw,140px)] w-[clamp(70px,9vw,140px)]" />
      <span aria-hidden data-depth="1.2" className="hs-sphere hero-glass-sphere right-[16%] top-[14%] hidden h-[clamp(40px,4.5vw,70px)] w-[clamp(40px,4.5vw,70px)] md:block" />
      <span aria-hidden data-depth="0.9" className="hs-sphere hero-glass-sphere bottom-[12%] right-[30%] h-[clamp(46px,5.5vw,90px)] w-[clamp(46px,5.5vw,90px)]" />

      {/* ISO badge, top-left (lg+) */}
      <div className="hs-badge absolute left-[4.5%] top-[124px] z-30 hidden lg:block">
        <IsoBadge size={136} reduce={reduce} />
      </div>

      {/* 5 — headline */}
      <h1
        id="hero-heading"
        aria-label="Somya Life Sciences"
        translate="no"
        className="hs-headline notranslate relative z-20 flex select-none flex-col items-center text-center will-change-transform"
      >
        <span aria-hidden className="block overflow-hidden px-[0.04em] pb-[0.04em] leading-[0.84]">
          <span className="display block text-[29vw] tracking-[0.004em] md:text-[min(18.5vw,24svh)]" style={{ color: BLUE }}>
            {chars('SOMYA', 'hs-somya')}
          </span>
        </span>
        <span aria-hidden className="mt-[0.02em] block overflow-hidden pb-[0.06em] leading-[0.86]">
          <span className="display block whitespace-nowrap text-[13.2vw] md:text-[min(11.4vw,14.5svh)]" style={{ color: TEAL_DEEP }}>
            {chars('LIFE SCIENCES', 'hs-life')}
          </span>
        </span>
      </h1>

      {/* supporting statement, focus, CTAs */}
      <div className="hs-support relative z-20 mt-5 flex flex-col items-center gap-4 text-center md:mt-6">
        <p className="hs-statement max-w-xl text-[16px] font-semibold leading-snug text-bevnavy sm:text-[18px]">
          Bridging Science, Language &amp; Global Healthcare.
        </p>
        <div className="hs-focus">
          <RotatingFocus reduce={reduce} />
        </div>
        <div className="hs-ctas mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/services"
            className="btn group text-white transition-[background,box-shadow,transform] duration-300 hover:-translate-y-0.5"
            style={{ background: `linear-gradient(135deg, ${BLUE}, #0a7fc0)`, border: `2px solid ${BLUE}`, boxShadow: '0 14px 30px -14px rgba(8,102,198,0.7)' }}
          >
            Explore Our Solutions
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
          <Link
            to="/#expertise"
            className="btn group border-2 bg-white/60 backdrop-blur-sm transition-colors duration-300 hover:bg-white"
            style={{ borderColor: TEAL_DEEP, color: TEAL_DEEP }}
          >
            <Microscope className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12" aria-hidden />
            Discover Our Research
          </Link>
        </div>
        {/* ISO badge in the flow below lg */}
        <div className="hs-badge-row mt-3 lg:hidden">
          <IsoBadge size={96} reduce={reduce} />
        </div>
      </div>

      {/* scroll cue (lg+ — below lg the ISO badge sits in the flow there) */}
      <div aria-hidden className="hs-cue pointer-events-none absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center lg:flex">
        <span className="flex h-9 w-[22px] justify-center rounded-full border-2 pt-1.5" style={{ borderColor: 'rgba(8,102,198,0.45)' }}>
          <span className="hero-cue-dot block h-2 w-[3px] rounded-full" style={{ background: TEAL }} />
        </span>
        <span className="mt-1.5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-bevnavy/50">Scroll</span>
      </div>

      {/* blend into the next section's cream */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[7svh] bg-gradient-to-t from-cream to-transparent" />
    </section>
  )
}
