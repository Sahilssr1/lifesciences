import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import QuoteForm from '../QuoteForm'
import { OFFICES } from '../../data/content'
import { Reveal } from '../Reveal'
import { SectionHead } from '../Royal'

export function Global() {
  return (
    <section aria-labelledby="global-heading" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHead script="Delhi is home. The world is the work." title="Global Reach" />
            <span id="global-heading" className="sr-only">
              Global Reach
            </span>
            <p className="mt-6 max-w-xl leading-relaxed text-bevnavy/85">
              Though our headquarters is located at New Delhi, the capital city of India, we
              utilize the modern communication amenities to the best of our advantage to
              co-ordinate 24×7 with our clients globally. Services in European and Asian
              languages are provided worldwide, through a global network of qualified native
              translators.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 border-2 border-bevnavy/25 px-4 py-2 text-sm font-bold">
                <Clock className="h-4 w-4 text-bevred" aria-hidden /> 24×7 availability
              </span>
              <span className="inline-flex items-center gap-2 border-2 border-bevnavy/25 px-4 py-2 text-sm font-bold">
                <Mail className="h-4 w-4 text-bevred" aria-hidden /> Reply within 3 hours
              </span>
            </div>
            <p className="mt-6 text-sm font-semibold text-bevnavy/70">
              100+ languages · European &amp; Asian languages worldwide · In-house and
              independent linguists, interpreters, translators, editors, quality assurance
              managers and web programmers.
            </p>
          </Reveal>

          <div className="space-y-4">
            {OFFICES.map((o, i) => (
              <Reveal key={o.city} delay={i * 0.08}>
                <article className="border-2 border-bevnavy/15 bg-white/40 p-6">
                  <h3 className="flex items-center gap-2 font-display text-lg uppercase tracking-wide text-bevnavy">
                    <MapPin className="h-5 w-5 text-bevred" aria-hidden /> {o.city}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-bevnavy/80">{o.address}</p>
                  <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-bold text-bevnavy">
                    <span className="inline-flex items-center gap-2">
                      <Phone className="h-4 w-4 text-bevred" aria-hidden /> {o.phone}
                    </span>
                    <span>{o.fax}</span>
                  </p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.25}>
              <p className="px-1 text-sm font-semibold text-bevnavy/75">
                Email us:{' '}
                <a href="mailto:info@somyatrans.com" className="font-bold text-bevred underline-offset-4 hover:underline">
                  info@somyatrans.com
                </a>
                {' '}· Website:{' '}
                <a href="https://www.somyatrans.com/" target="_blank" rel="noreferrer" className="font-bold text-bevred underline-offset-4 hover:underline">
                  www.somyatrans.com
                </a>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="bg-bevred py-20 text-creamtext sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="script text-[2rem] text-creamtext sm:text-[2.4rem]">Start a conversation</p>
            <h2
              id="cta-heading"
              className="display distress mt-2 text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.95] text-creamtext"
            >
              Let&rsquo;s Make Healthcare Communication Global.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-creamtext/90">
              Connect with our team to discuss your life sciences and healthcare localization
              requirements.
            </p>
            <Link to="/contact" className="btn btn-navy mt-9">
              Start a Conversation <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <p className="mt-5 text-sm font-bold text-creamtext/80">
              Contact us now for a free quote — we will get back to you within 3 hours.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <QuoteForm onRed />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
