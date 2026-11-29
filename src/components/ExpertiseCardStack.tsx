import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { EXPERTISE } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

/**
 * Sticky card stack — hand-built equivalent of Skiper UI skiper17
 * ("Card stack with gsap and rotate", StickyCard002).
 * NOT the Skiper component source: this is our own implementation
 * using GSAP ScrollTrigger + Lenis (see App.tsx). Attribution:
 * "Sticky card stack animation inspired by Skiper UI — skiper17
 * (https://skiper-ui.com/v1/skiper17), free version, attribution required."
 *
 * Behaviour: on md+ screens each card sticks at the top while the
 * next one scrolls over it; the card underneath scales down slightly
 * and rotates a few degrees (scrubbed to scroll). On mobile (<768px)
 * and with prefers-reduced-motion there is no sticky/rotate/scale —
 * the cards are a plain stacked list with a simple fade, no overlap,
 * no clipping.
 */
export default function ExpertiseCardStack() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const isDesktop = window.matchMedia('(min-width: 768px)').matches
      if (reduced || !isDesktop) return

      const cards = gsap.utils.toArray<HTMLElement>('.card-stack-card', containerRef.current)
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, {
          scale: 0.92,
          rotate: i % 2 === 0 ? -1.4 : 1.4,
          transformOrigin: 'center top',
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top 100',
            end: 'bottom 100',
            scrub: 0.5,
          },
        })
      })
    },
    { scope: containerRef },
  )

  return (
    <div ref={containerRef} className="relative mt-12">
      {EXPERTISE.map((item, i) => (
        <article
          key={item.id}
          aria-label={`${item.no} — ${item.title}`}
          className="card-stack-card mb-6 overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-24px_rgba(15,42,46,0.35)] ring-1 ring-teal/25 last:mb-0 md:sticky md:top-24 md:mb-20 md:h-[480px] dark:bg-pinecard dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] dark:ring-white/10"
        >
          <div className="grid md:h-full md:grid-cols-2">
            <div className="relative min-h-[220px] overflow-hidden">
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                width={1200}
                height={800}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-pine/85 px-5 py-3 text-sm font-bold text-white">
                <span>{item.no} / 07</span>
                <span className="text-teallight">{item.title}</span>
              </div>
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="eyebrow text-tealdeep dark:text-teallight">
                {item.no} — Field {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="display mt-3 text-2xl font-extrabold text-ink sm:text-3xl dark:text-minttext">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] font-bold leading-snug text-pinedeep dark:text-teallight">
                {item.short}
              </p>
              {/* No line-clamp: every description is now 2 complete
                  sentences (see content.ts) and renders in full on the
                  front card — no mid-sentence ellipsis. The 480px card
                  height leaves headroom for the full paragraph, the
                  chips and the link. */}
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-minttext/75">
                {item.body}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {item.docs.slice(0, 5).map((d) => (
                  <li
                    key={d}
                    className="rounded-full border border-teal/30 bg-mint px-3 py-1.5 text-xs font-semibold text-pinedeep dark:border-white/15 dark:bg-white/5 dark:text-minttext"
                  >
                    {d}
                  </li>
                ))}
                {item.docs.length > 5 && (
                  <li className="rounded-full bg-tealdeep px-3 py-1.5 text-xs font-bold text-white">
                    +{item.docs.length - 5} more
                  </li>
                )}
              </ul>
              <a
                href="/contact"
                className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-tealdeep transition hover:text-pinedeep dark:text-teallight dark:hover:text-white"
              >
                Discuss a {item.title.toLowerCase()} project{' '}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </article>
      ))}
      {/* End spacer (desktop stack only): extends the sticky container
          below the final card, so card 07 stays stuck fully below the
          76px header while you scroll through it — it is never sliced
          at the top by the header as the next section arrives. The
          outgoing "Discuss…" link slicing mid-transition is expected
          stack behaviour and is left as-is. */}
      <div aria-hidden className="hidden h-[30vh] md:block" />
    </div>
  )
}
