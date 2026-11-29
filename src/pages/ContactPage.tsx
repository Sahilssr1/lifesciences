import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import QuoteForm from '../components/QuoteForm'
import { OFFICES } from '../data/content'
import { Reveal } from '../components/Reveal'

/** /contact — Royal Bev contact-panel language. "Every success begins
 * with a plan." as the script line; the existing Contact heading
 * "Tell us what needs translating." is kept. Simulated form
 * (name/email/phone/message via QuoteForm) + 3 offices. */
export default function ContactPage() {
  return (
    <main>
      <section className="bg-bevred pb-20 pt-40 text-creamtext sm:pt-48">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="script text-[2.2rem] text-creamtext sm:text-[2.6rem]">
              Every success begins with a plan.
            </p>
            <h1 className="display distress mt-2 max-w-4xl text-[clamp(2.8rem,7vw,6rem)] leading-[0.92] text-creamtext">
              Tell us what needs translating.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-creamtext/90">
              Contact us now for a free quote. We will get back to you within 3 hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <QuoteForm />
          </Reveal>
          <div>
            <Reveal delay={0.08}>
              <h2 className="display text-3xl uppercase tracking-wide text-bevnavy">Our offices</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-bevnavy/80">
                Reaching us is just a phone call away, irrespective of the time or place.
                Making our services available 24×7 has proved highly beneficial for us and our
                global customers alike.
              </p>
            </Reveal>
            <div className="mt-7 space-y-5">
              {OFFICES.map((o, i) => (
                <Reveal key={o.city} delay={0.08 + i * 0.04} initialOpacity={0.6} duration={0.45}>
                  <article className="border-2 border-bevnavy/15 bg-white/40 p-6">
                    <h3 className="flex items-center gap-2 font-display text-lg uppercase tracking-wide text-bevnavy">
                      <MapPin className="h-5 w-5 text-bevred" aria-hidden /> {o.city}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-bevnavy/80">{o.address}</p>
                    <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold text-bevnavy">
                      <span className="inline-flex items-center gap-2">
                        <Phone className="h-4 w-4 text-bevred" aria-hidden /> {o.phone}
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
                  className="btn btn-red"
                >
                  <Mail className="h-4 w-4" aria-hidden /> info@somyatrans.com
                </a>
                <span className="inline-flex items-center gap-2 border-2 border-bevnavy/25 px-5 py-2.5 text-sm font-bold text-bevnavy">
                  <Clock className="h-4 w-4 text-bevred" aria-hidden /> 24×7 availability
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}
