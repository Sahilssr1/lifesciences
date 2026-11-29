import { ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { NAV, OFFICES, SERVICES } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-pinedark text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.9fr_1.1fr]">
          <div>
            <span className="inline-flex items-center rounded-md bg-white dark:bg-pinecard px-2.5 py-1.5">
              <img src="/logo.png" alt="Somya Translators Pvt. Ltd. logo" className="h-10 w-auto" />
            </span>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/70">
              Somya Life Sciences is helping life sciences and healthcare companies reach the
              global market — providing localization and life science translation services that
              back their endeavours, from clinical trials to product launch.
            </p>
            <p className="mt-4 text-xs font-bold tracking-[0.18em] text-teallight">
              ISO 9001:2015 CERTIFIED
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:info@somyatrans.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/85 transition hover:border-teallight hover:text-white"
              >
                <Mail className="h-4 w-4 text-teallight" aria-hidden /> info@somyatrans.com
              </a>
              <a
                href="https://www.somyatrans.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/85 transition hover:border-teallight hover:text-white"
              >
                <Globe className="h-4 w-4 text-teallight" aria-hidden /> somyatrans.com
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="eyebrow text-white/50">Navigate</h3>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-[15px] text-white/80 transition hover:text-teallight">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className="eyebrow text-white/50">Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services#${s.id}`}
                    className="text-[15px] text-white/80 transition hover:text-teallight"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="text-[15px] font-semibold text-teallight">
                  All services →
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow text-white/50">Offices</h3>
            <ul className="mt-5 space-y-5">
              {OFFICES.map((o) => (
                <li key={o.city} className="text-[14px] leading-relaxed text-white/75">
                  <p className="flex items-start gap-2 font-semibold text-white">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teallight" aria-hidden /> {o.city}
                  </p>
                  <p className="mt-1 pl-6">{o.address}</p>
                  <p className="mt-1 flex items-center gap-2 pl-6">
                    <Phone className="h-3.5 w-3.5 text-teallight" aria-hidden /> {o.phone}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Somya Life Sciences — Somya Translators Pvt. Ltd. All rights reserved.</p>
          <p>
            <Link to="/contact" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <span className="mx-3 text-white/25">|</span>
            Life science medical translation &amp; localization
          </p>
        </div>
        <p className="mt-4 text-[12px] text-white/40">
          Card-stack animation inspired by{' '}
          <a
            href="https://skiper-ui.com/v1/skiper17"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 transition hover:text-white"
          >
            Skiper UI — skiper17
          </a>
          .
        </p>
      </div>
    </footer>
  )
}
