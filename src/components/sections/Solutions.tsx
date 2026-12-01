import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Atom, Dna, FileCheck2, FlaskConical, Microscope } from 'lucide-react'
import { useLayoutEffect, useRef, type ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import { EXPERTISE } from '../../data/content'
import { SectionHead } from '../Royal'

gsap.registerPlugin(ScrollTrigger)

/** Life-science solutions — 5-card bento (2026-11-30).
 * 1 large featured card (deep blue, molecular line-art, tags, CTA) and
 * 4 image cards in a 2×2 grid (biotech, pharma, molecular diagnostics,
 * regulatory) using Somya's existing expertise copy and imagery.
 * Hover: image zoom, overlay deepens, card lifts, arrow slides, teal
 * edge glow. GSAP ScrollTrigger reveal (featured slides in, cards rise
 * in sequence, images unmask). prefers-reduced-motion: static. */

const BLUE = '#216d9f'
const TEAL = '#63bacb'

type Icon = ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean }>
const PICK: { id: string; label: string; icon: Icon }[] = [
  { id: 'biotechnology', label: 'Biotechnology', icon: Dna },
  { id: 'pharmaceutical', label: 'Pharmaceutical research', icon: FlaskConical },
  { id: 'diagnostics', label: 'Molecular science', icon: Microscope },
  { id: 'regulatory', label: 'Life-science compliance', icon: FileCheck2 },
]

const CARDS = PICK.map((p) => {
  const e = EXPERTISE.find((x) => x.id === p.id)!
  return { ...p, title: e.title, text: e.short, image: e.image }
})

const TAGS = ['Clinical Trials', 'Regulatory', 'Pharma', 'Devices']

/** Faint molecular network drawn behind the featured card's copy. */
function MolecularArt() {
  const nodes: [number, number][] = [
    [300, 60], [360, 120], [330, 200], [250, 230], [200, 160], [240, 90], [410, 210], [380, 290], [290, 300], [450, 130],
  ]
  const links: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 9], [2, 6], [6, 7], [7, 8], [8, 3], [6, 9]]
  return (
    <svg aria-hidden viewBox="0 0 480 340" className="pointer-events-none absolute -right-10 -top-6 h-[78%] w-auto opacity-[0.22] transition-transform duration-[1.2s] ease-out group-hover:rotate-6 group-hover:scale-105">
      <circle cx="320" cy="180" r="150" fill="none" stroke="white" strokeWidth="1" />
      <circle cx="320" cy="180" r="110" fill="none" stroke="white" strokeWidth="0.8" strokeDasharray="3 6" />
      <ellipse cx="320" cy="180" rx="150" ry="55" fill="none" stroke="white" strokeWidth="0.8" />
      <ellipse cx="320" cy="180" rx="55" ry="150" fill="none" stroke="white" strokeWidth="0.8" />
      {links.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="white" strokeWidth="1.4" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 7 : 4.5} fill={i % 2 ? TEAL : 'white'} />
      ))}
    </svg>
  )
}

export default function Solutions() {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  useLayoutEffect(() => {
    const el = root.current
    if (!el || reduce) return
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el)
      // fromTo (not from): under React StrictMode's dev double-run a
      // from() tween can read the previous run's leftover offset as its
      // END value and freeze the cards 50px low. Explicit end values
      // always settle at the resting layout.
      const st = { trigger: el, start: 'top 72%', once: true }
      const late = { ...st, start: 'top 62%' }
      gsap.fromTo(q('.sol-head'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: st })
      gsap.fromTo(q('.sol-featured'), { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { ...st, start: 'top 65%' } })
      gsap.fromTo(
        q('.sol-featured .sol-tag'),
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, delay: 0.5, ease: 'power2.out', scrollTrigger: { ...st, start: 'top 65%' } },
      )
      gsap.fromTo(q('.sol-card'), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', clearProps: 'transform', scrollTrigger: late })
      gsap.fromTo(
        q('.sol-img'),
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, stagger: 0.12, ease: 'power3.inOut', scrollTrigger: late },
      )
    }, el)
    return () => ctx.revert()
  }, [reduce])

  return (
    <section ref={root} id="solutions" aria-labelledby="solutions-heading" className="bg-cream pb-20 pt-4 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="sol-head flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead script="Where our words work" title="Life-Science Solutions" />
          <span id="solutions-heading" className="sr-only">
            Life-Science Solutions
          </span>
          <p className="max-w-md text-[15px] leading-relaxed text-bevnavy/75 lg:text-right">
            Specialist translation for the fields where one wrong term changes the result.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,2fr)]">
          {/* ── Featured card ── */}
          <article
            className="sol-featured group relative flex min-h-[460px] flex-col overflow-hidden rounded-[22px] border-2 p-7 text-white shadow-[0_30px_60px_-34px_rgba(18,63,95,0.8)] sm:p-9"
            style={{ borderColor: '#1d6493', background: `radial-gradient(120% 90% at 85% 0%, #2b82b6 0%, #216d9f 42%, #123f5f 100%)` }}
          >
            <MolecularArt />
            <span className="relative inline-flex w-fit items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] backdrop-blur-sm">
              <Atom className="h-3.5 w-3.5" aria-hidden /> Featured
            </span>
            <div className="relative mt-auto pt-16">
              <h3 className="display text-[clamp(2.2rem,4vw,3.2rem)] leading-[0.95]">Life-Science Translation</h3>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/80">
                Helping life sciences and healthcare companies reach the global market — from clinical trials to product launch.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {TAGS.map((t) => (
                  <li key={t} className="sol-tag rounded-full border border-white/35 bg-white/10 px-3 py-1 text-[12px] font-bold">
                    {t}
                  </li>
                ))}
              </ul>
              <Link
                to="/services"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-extrabold uppercase tracking-[0.12em] transition-[gap,background] duration-300 hover:gap-3 hover:bg-[#EAF6FC]"
                style={{ color: BLUE }}
              >
                Explore services <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </article>

          {/* ── 2×2 image cards ── */}
          <div className="grid gap-5 sm:grid-cols-2">
            {CARDS.map(({ id, label, icon: Icon, title, text, image }) => (
              <Link
                key={id}
                to="/#expertise"
                className="sol-card group relative flex min-h-[220px] flex-col overflow-hidden rounded-[22px] border-2 border-bevnavy/15 text-white shadow-[0_20px_40px_-28px_rgba(18,63,95,0.7)] transition-[translate,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1.5 hover:border-[#63bacb] hover:shadow-[0_30px_60px_-30px_rgba(33,109,159,0.75)] sm:min-h-[230px]"
              >
                <div className="sol-img absolute inset-0">
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                </div>
                {/* blue overlay, deepens on hover */}
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,63,95,0.35)_0%,rgba(18,63,95,0.78)_58%,rgba(12,40,62,0.95)_100%)] transition-opacity duration-500 group-hover:opacity-90" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(135deg,rgba(99,186,203,0.28),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative flex h-full flex-col p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon aria-hidden strokeWidth={1.8} className="h-5 w-5" />
                  </span>
                  <div className="mt-auto pt-10">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.2em]" style={{ color: '#7fe3db' }}>
                      {label}
                    </p>
                    <h3 className="mt-1.5 text-[1.25rem] font-extrabold leading-tight">{title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-[14px] leading-snug text-white/80">{text}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-white/90 transition-[gap] duration-300 group-hover:gap-2.5">
                      Learn more <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
