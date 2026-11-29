import { Clock, Globe2, Languages } from 'lucide-react'
import { INDUSTRIES, WHY } from '../../data/content'
import { Reveal } from '../Reveal'
import { SectionHead } from '../Royal'

export function Why() {
  return (
    <section aria-labelledby="why-heading" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHead script="Why choose Somya" title="Why Somya" />
              <span id="why-heading" className="sr-only">
                Why Somya
              </span>
              <p className="mt-6 leading-relaxed text-bevnavy/85">
                Only a few agencies cater to the medical field specifically. Our team comprises
                professionals who are highly qualified and up to date with events related to the
                pharmaceutical and health sector — and reaching us is just a phone call away,
                irrespective of the time or place.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  { icon: Clock, title: 'Deadlines never missed', body: 'The deadline assigned by the client is efficiently met with.' },
                  { icon: Languages, title: 'Native speakers, every project', body: 'Professional, highly trained native language translators for each individual project.' },
                  { icon: Globe2, title: '24×7, worldwide', body: 'Making our services available 24×7 has proved highly beneficial for us and our global customers alike.' },
                ].map((f) => (
                  <div key={f.title} className="flex gap-4 border-t-2 border-bevnavy/30 pt-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-bevred bg-bevnavy text-creamtext">
                      <f.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-display text-base uppercase tracking-wide text-bevnavy">{f.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-bevnavy/75">{f.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-x-8 sm:grid-cols-2">
              {WHY.map((w, i) => (
                <Reveal key={w.title} delay={Math.min(i * 0.04, 0.3)}>
                  <div className="flex gap-4 border-t-2 border-bevnavy/30 py-5">
                    <span className="font-display text-lg text-bevred">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-display text-[17px] uppercase tracking-wide text-bevnavy">{w.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-bevnavy/75">{w.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Industries — Royal Bev "Meet the Brands" red logo wall: RED section,
 * 10 industries as a 3-column wall of huge cream text cells. */
export function Industries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative overflow-hidden bg-bevred py-20 text-creamtext sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHead
            onRed
            script="Wherever science is made, we go with it"
            title="Industries"
          />
          <span id="industries-heading" className="sr-only">
            Industries
          </span>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-creamtext/85">
            Whether you are a pharmaceutical, biotech, bio-pharmaceutical, clinical trials,
            regulatory, contract research, manufacturing, clinical or molecular diagnostic,
            medical device or healthcare service provider — Somya serves you.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.name} delay={Math.min(i * 0.03, 0.24)} className="bg-bevred">
              <article className="flex h-full min-h-[190px] flex-col items-center justify-center border-2 border-creamtext/50 px-6 py-10 text-center">
                <p className="font-display text-sm tracking-[0.25em] text-creamtext/60">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="display mt-3 text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.02] text-creamtext">
                  {ind.name}
                </h3>
                <p className="mt-3 max-w-[280px] text-sm leading-relaxed text-creamtext/80">{ind.note}</p>
              </article>
            </Reveal>
          ))}
          {/* CTA spans the remaining 2 columns of the last row (lg: 10 industries fill
              3 rows + 1 cell; sm: 5 rows of 2) so the grid has no empty orphan cell. */}
          <Reveal className="bg-bevred sm:col-span-2 lg:col-span-2">
            <article className="flex h-full min-h-[190px] flex-col items-center justify-center border-2 border-dashed border-creamtext/50 px-6 py-10 text-center">
              <p className="font-display text-sm tracking-[0.25em] text-creamtext/60">YOUR SECTOR</p>
              <h3 className="display mt-3 text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.02] text-creamtext">
                Not listed here?
              </h3>
              <p className="mt-3 max-w-[280px] text-sm leading-relaxed text-creamtext/80">
                Somya has experience across legal, telecom, medical, technical, aviation,
                tourism, financial and other document translation — ask us.
              </p>
              <a
                href="/contact"
                className="mt-4 font-display text-sm uppercase tracking-wide text-creamtext underline underline-offset-4 hover:text-bevnavy"
              >
                Ask about your sector →
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
