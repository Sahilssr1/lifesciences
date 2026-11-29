import { Clock, Globe2, Languages } from 'lucide-react'
import { INDUSTRIES, WHY } from '../../data/content'
import { Reveal } from '../Reveal'

export function Why() {
  return (
    <section aria-labelledby="why-heading" className="bg-cream dark:bg-coal pb-16 pt-24 sm:pb-20 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow text-amberdeep dark:text-amber">F — Why choose Somya</p>
              <h2 id="why-heading" className="display mt-4 text-4xl font-extrabold text-ink dark:text-creamtext sm:text-5xl">
                Why teams hand us the words that matter most.
              </h2>
              <p className="mt-5 leading-relaxed text-muted dark:text-muteddark">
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
                  <div key={f.title} className="flex gap-4 border-t border-ink/10 dark:border-white/10 pt-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coal dark:bg-coaldark text-white">
                      <f.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-display font-bold text-ink dark:text-creamtext">{f.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted dark:text-muteddark">{f.body}</p>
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
                  <div className="flex gap-4 border-t border-ink/10 dark:border-white/10 py-5">
                    <span className="font-display text-sm font-extrabold text-amberdeep dark:text-amber">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-display text-[17px] font-bold text-ink dark:text-creamtext">{w.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted dark:text-muteddark">{w.body}</p>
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

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-heading" className="overflow-hidden bg-white dark:bg-carddark py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow text-amberdeep dark:text-amber">G — Industries we serve</p>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="industries-heading" className="display max-w-2xl text-4xl font-extrabold text-ink dark:text-creamtext sm:text-5xl">
              Wherever science is made, we go with it.
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-muted dark:text-muteddark">
              Whether you are a pharmaceutical, biotech, bio-pharmaceutical, clinical trials,
              regulatory, contract research, manufacturing, clinical or molecular diagnostic,
              medical device or healthcare service provider — Somya serves you.
            </p>
          </div>
        </Reveal>
      </div>

      {/*
        The scroller is NOT wrapped in <Reveal>: that whileInView fade kept
        the whole card row at opacity 0 while scrolling past, which read as
        a tall blank white band before Global Reach. Cards render immediately.
      */}
      <div className="mt-10">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {INDUSTRIES.map((ind, i) => (
            <article
              key={ind.name}
              className="group w-[280px] shrink-0 snap-start rounded-2xl bg-coal dark:bg-coaldark p-7 text-white transition-colors hover:bg-amberdeep sm:w-[320px]"
            >
              <p className="font-display text-sm font-bold text-amberdeep dark:text-amber">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-14 font-display text-2xl font-extrabold leading-tight">{ind.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{ind.note}</p>
              <span className="mt-6 block h-px w-10 bg-honey transition-all duration-300 group-hover:w-20" aria-hidden />
            </article>
          ))}
          <article className="flex w-[280px] shrink-0 snap-start flex-col justify-between rounded-2xl border-2 border-dashed border-ink/20 dark:border-white/15 p-7 sm:w-[320px]">
            <p className="text-sm font-bold tracking-wide text-muted dark:text-muteddark">YOUR SECTOR</p>
            <div>
              <h3 className="font-display text-2xl font-extrabold leading-tight text-ink dark:text-creamtext">
                Not listed here?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted dark:text-muteddark">
                Somya has experience across legal, telecom, medical, technical, aviation,
                tourism, financial and other document translation — ask us.
              </p>
              <a href="/contact" className="mt-5 inline-block font-display text-sm font-bold text-amberdeep dark:text-amber hover:text-amberdeep dark:text-amber">
                Ask about your sector →
              </a>
            </div>
          </article>
        </div>
        <p className="mt-2 px-5 text-xs font-semibold tracking-wide text-muted dark:text-muteddark sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          SCROLL HORIZONTALLY →
        </p>
      </div>
    </section>
  )
}
