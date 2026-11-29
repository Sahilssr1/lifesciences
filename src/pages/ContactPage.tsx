import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import QuoteForm from '../components/QuoteForm'
import { OFFICES } from '../data/content'
import { Reveal } from '../components/Reveal'

export default function ContactPage() {
  return (
    <main>
      <section className="bg-coal dark:bg-coaldark pb-20 pt-36 text-white sm:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow text-amberdeep dark:text-amber">Contact</p>
            <h1 className="display mt-4 max-w-3xl text-4xl font-extrabold sm:text-6xl">
              Tell us what needs translating.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
              Contact us now for a free quote. We will get back to you within 3 hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper dark:bg-coal py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <QuoteForm />
          </Reveal>
          <div>
            <Reveal delay={0.08}>
              <h2 className="display text-2xl font-extrabold text-ink dark:text-creamtext">Our offices</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted dark:text-muteddark">
                Reaching us is just a phone call away, irrespective of the time or place.
                Making our services available 24×7 has proved highly beneficial for us and our
                global customers alike.
              </p>
            </Reveal>
            <div className="mt-7 space-y-5">
              {OFFICES.map((o, i) => (
                <Reveal
                  key={o.city}
                  delay={0.08 + i * 0.04}
                  initialOpacity={0.6}
                  duration={0.45}
                >
                  <article className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-carddark p-6">
                    <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink dark:text-creamtext">
                      <MapPin className="h-5 w-5 text-amberdeep dark:text-amber" aria-hidden /> {o.city}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted dark:text-muteddark">{o.address}</p>
                    <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-ink dark:text-creamtext">
                      <span className="inline-flex items-center gap-2">
                        <Phone className="h-4 w-4 text-amberdeep dark:text-amber" aria-hidden /> {o.phone}
                      </span>
                      <span>{o.fax}</span>
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.25}>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="mailto:info@somyatrans.com"
                  className="inline-flex items-center gap-2 rounded-full bg-coal dark:bg-coaldark px-5 py-2.5 text-sm font-bold text-white hover:bg-amberdeep"
                >
                  <Mail className="h-4 w-4" aria-hidden /> info@somyatrans.com
                </a>
                <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 dark:border-white/15 px-5 py-2.5 text-sm font-bold text-ink dark:text-creamtext">
                  <Clock className="h-4 w-4 text-amberdeep dark:text-amber" aria-hidden /> 24×7 availability
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}
