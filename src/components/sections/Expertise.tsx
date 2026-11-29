import { ArrowUpRight } from 'lucide-react'
import { EXPERTISE } from '../../data/content'
import { Reveal } from '../Reveal'
import { Rings, SectionHead } from '../Royal'

/** Expertise — Royal Bev red-band language. The Skiper17 sticky card
 * stack was REPLACED by this section (see README): 7 expertise areas
 * as oversized numbered rows with full 2-sentence descriptions, chips
 * and a "Discuss a {title} project" link. No sticky stack, no Skiper
 * credit anywhere on the site. */
export default function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative overflow-hidden bg-bevred py-20 text-creamtext sm:py-28"
    >
      <Rings />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHead
              onRed
              script="One promise: nothing lost in translation."
              title="Seven Fields"
            />
            <span id="expertise-heading" className="sr-only">
              Seven Fields
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-creamtext/85">
              We provide translation services for diverse LifeScience areas including
              biotechnology, food processing, pharmaceuticals and biomedicine — for
              pharmaceutical, biotech, bio-pharmaceutical, clinical trials, regulatory, contract
              research, manufacturing, diagnostic and medical device organizations.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t-2 border-creamtext/25">
          {EXPERTISE.map((item, i) => (
            <Reveal key={item.id} delay={Math.min(i * 0.04, 0.24)}>
              <article className="grid gap-5 border-b-2 border-creamtext/25 py-10 lg:grid-cols-[110px_1fr_1.4fr] lg:gap-10">
                <p className="display distress text-[clamp(2.6rem,5vw,4rem)] leading-none text-creamtext/90">
                  {item.no}
                </p>
                <div>
                  <h3 className="display text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.02] text-creamtext">
                    {item.title}
                  </h3>
                  <p className="script mt-2 text-[1.6rem] leading-tight text-creamtext/90">{item.short}</p>
                  <a
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-2 font-display text-sm uppercase tracking-wide text-creamtext underline-offset-4 hover:text-bevnavy hover:underline"
                  >
                    Discuss a {item.title.toLowerCase()} project{' '}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
                <div>
                  <p className="text-[15px] leading-relaxed text-creamtext/90">{item.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.docs.map((d) => (
                      <li
                        key={d}
                        className="border border-creamtext/40 px-3 py-1.5 text-xs font-bold text-creamtext"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <p className="font-display text-lg uppercase tracking-wide">ISO 9001:2015 Certified</p>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-creamtext/85">
            Up to 100 languages, with native-speaker review on every project — and a free
            quote within 3 hours.
          </p>
        </div>
      </div>
    </section>
  )
}
