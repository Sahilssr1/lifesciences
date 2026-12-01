import { useReducedMotion } from 'framer-motion'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import HeroBackdrop from '../hero/HeroBackdrop'
import HeroIntro from '../hero/HeroIntro'
import { ProtectedFlow, ProtectedSides } from '../hero/Protected'
import { lowPowerDevice, webglAvailable } from '../hero/webgl'

/** HERO — 3D wave (2026-12-01).
 *
 * Same design as the somya-lifescience-new hero
 * (github.com/rohan3294/somya-lifescience-new): the flowing 3D
 * membrane wave fills the hero (layered vertex-coloured wave sheets,
 * pale filaments, depth particles, a slowly turning DNA helix and two
 * molecules, orthographic camera, soft light rig with a sweeping cyan
 * highlight), the ISO 17100:2015 badge top-left, and the tagline with
 * the rotating focus line top-right (both in a flow row below lg).
 *
 * At the owner's request the giant SOMYA / LIFE SCIENCES headline is
 * REMOVED (both the DOM type and the 3D brand plane). Without it the
 * source's pinned scroll sequence has nothing to reveal, so the hero
 * scrolls normally. 2026-12-01: the centre translation line and the
 * two CTAs were removed too (owner's request) — the hero is the wave,
 * the ISO badge and the tagline with its rotating focus line.
 *
 * The 3D canvas is lazy-loaded only after a WebGL check and pauses
 * off screen / in a hidden tab. No WebGL or prefers-reduced-motion →
 * a static layered SVG wave in the same colours. */

const WaveCanvas = lazy(() => import('../hero/WaveCanvas'))

/** Static fallback wave (same palette), from the source's HeroFallback. */
function StaticWave() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[46%] w-full" viewBox="0 0 1440 420" preserveAspectRatio="none">
      <path d="M0,260 C240,180 420,330 720,270 C1020,210 1200,320 1440,240 L1440,420 L0,420 Z" fill="#63bacb" opacity="0.35" />
      <path d="M0,310 C260,240 480,370 760,320 C1040,270 1240,360 1440,300 L1440,420 L0,420 Z" fill="#216d9f" opacity="0.30" />
      <path d="M0,350 C280,300 520,400 800,360 C1080,320 1260,390 1440,345 L1440,420 L0,420 Z" fill="#004b87" opacity="0.22" />
      <path d="M0,260 C240,180 420,330 720,270 C1020,210 1200,320 1440,240" fill="none" stroke="#e0f7fc" strokeWidth="2" opacity="0.8" />
    </svg>
  )
}

export default function Hero() {
  const reduce = useReducedMotion() ?? false
  const [mode, setMode] = useState<'pending' | '3d' | 'fallback'>('pending')
  const [lowPower] = useState(() => typeof window !== 'undefined' && lowPowerDevice())
  const [compact, setCompact] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches)
  const [active, setActive] = useState(true)
  const stage = useRef<HTMLElement>(null)

  useEffect(() => {
    setMode(reduce || !webglAvailable() ? 'fallback' : '3d')
  }, [reduce])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    const fn = () => setCompact(mq.matches)
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])

  // Pause WebGL rendering when off screen or the tab is hidden.
  useEffect(() => {
    if (mode !== '3d' || !stage.current) return
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting && !document.hidden), { threshold: 0.02 })
    io.observe(stage.current)
    const vis = () => setActive(!document.hidden)
    document.addEventListener('visibilitychange', vis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', vis)
    }
  }, [mode])

  return (
    <section
      ref={stage}
      aria-labelledby="hero-heading"
      className="hero relative isolate flex min-h-[86svh] flex-col overflow-hidden bg-cream pt-[100px] md:h-svh md:min-h-[620px]"
    >
      <h1 id="hero-heading" className="sr-only">
        Somya Life Sciences — Bridging Science, Language &amp; Global Healthcare
      </h1>

      <HeroBackdrop reduce={reduce} />

      {/* 3D wave layer — behind the copy and the protected components. */}
      {mode === '3d' && (
        <div aria-hidden className="absolute inset-0 z-[1]" style={{ animation: 'hero-canvas-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both' }}>
          <Suspense fallback={null}>
            <WaveCanvas lowPower={lowPower} compact={compact} active={active} />
          </Suspense>
        </div>
      )}
      {mode === 'fallback' && <StaticWave />}

      {/* Centre intro: company eyebrow, serif tagline, short description. */}
      <HeroIntro reduce={reduce} />

      {/* ISO badge + tagline/focus — same placements as the source. */}
      <ProtectedSides reduce={reduce} />
      <ProtectedFlow reduce={reduce} />

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[8svh] bg-gradient-to-t from-cream to-transparent" />
    </section>
  )
}
