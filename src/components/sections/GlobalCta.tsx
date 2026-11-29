import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OFFICES } from '../../data/content'
import { Reveal } from '../Reveal'

export function Global() {
  return (
    <section aria-labelledby="global-heading" className="relative overflow-hidden bg-coal dark:bg-coaldark py-16 text-white sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 40%, #16a6a0 1.5px, transparent 1.5px), radial-gradient(circle at 38% 28%, #1769aa 1.5px, transparent 1.5px), radial-gradient(circle at 55% 55%, #16a6a0 1.5px, transparent 1.5px), radial-gradient(circle at 72% 32%, #ffffff 1.5px, transparent 1.5px), radial-gradient(circle at 84% 60%, #1769aa 1.5px, transparent 1.5px), radial-gradient(circle at 30% 72%, #ffffff 1.5px, transparent 1.5px), radial-gradient(circle at 62% 78%, #16a6a0 1.5px, transparent 1.5px)',
          backgroundSize: '100% 100%',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-amber">H — Global reach</p>
            <h2 id="global-heading" className="display mt-4 text-4xl font-extrabold sm:text-5xl">
              Delhi is home. The world is the work.
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-white/75">
              Though our headquarters is located at New Delhi, the capital city of India, we
              utilize the modern communication amenities to the best of our advantage to
              co-ordinate 24×7 with our clients globally. Services in European and Asian
              languages are provided worldwide, through a global network of qualified native
              translators.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold">
                <Clock className="h-4 w-4 text-amber" aria-hidden /> 24×7 availability
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold">
                <Mail className="h-4 w-4 text-amber" aria-hidden /> Reply within 3 hours
              </span>
            </div>
            <p className="mt-6 text-sm text-white/60">
              100+ languages · European &amp; Asian languages worldwide · In-house and
              independent linguists, interpreters, translators, editors, quality assurance
              managers and web programmers.
            </p>
          </Reveal>

          <div className="space-y-4">
            {OFFICES.map((o, i) => (
              <Reveal key={o.city} delay={i * 0.08}>
                <article className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                    <MapPin className="h-5 w-5 text-amber" aria-hidden /> {o.city}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{o.address}</p>
                  <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold text-white/85">
                    <span className="inline-flex items-center gap-2">
                      <Phone className="h-4 w-4 text-amber" aria-hidden /> {o.phone}
                    </span>
                    <span>{o.fax}</span>
                  </p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.25}>
              <p className="px-1 text-sm text-white/60">
                Email us:{' '}
                <a href="mailto:info@somyatrans.com" className="font-semibold text-amber hover:text-white">
                  info@somyatrans.com
                </a>
                {' '}· Website:{' '}
                <a href="https://www.somyatrans.com/" target="_blank" rel="noreferrer" className="font-semibold text-amber hover:text-white">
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
  // Contrast fix: the gold band keeps near-black ink text in BOTH
  // themes (ink #1a1408 on honey #e9a319 is ~7:1; on the dark-mode
  // deeper gold #b97f0a it is still >4.5:1). White/pale-cream body
  // text on bright gold was unreadable. The coal button keeps white
  // text on a near-black background (~15:1) in both themes.
  return (
    <section aria-labelledby="cta-heading" className="bg-honey py-16 sm:py-20 dark:bg-[#b97f0a]">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow text-ink/60">I — Start a conversation</p>
          <h2
            id="cta-heading"
            className="display mx-auto mt-4 max-w-3xl text-4xl font-extrabold text-ink sm:text-6xl"
          >
            Say it in every language that matters.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
            Connect with our team to discuss your life sciences and healthcare localization
            requirements.
          </p>
          <Link
            to="/contact"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-display text-[15px] font-bold text-white transition hover:bg-black"
          >
            Start a Conversation <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <p className="mt-5 text-sm font-semibold text-ink/70">
            Contact us now for a free quote — we will get back to you within 3 hours.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
