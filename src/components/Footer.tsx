import { Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OFFICES } from '../data/content'
import Logo from './Logo'

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

/** Royal Bev footer, Somya only: cream, 3 columns — logo, huge
 * stacked navy nav (real routes only), contact block. No newsletter
 * (Somya has none), no invented links (no Privacy/Terms pages). */
export default function Footer() {
  return (
    <footer className="bg-cream text-bevnavy">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1fr_1fr] lg:py-20">
        <div>
          <Logo imgClassName="h-12 w-auto sm:h-14" wordmarkClassName="text-xl leading-none sm:text-2xl" />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed">
            Somya Life Sciences is helping life sciences and healthcare companies reach the
            global market — providing localization and life science translation services that
            back their endeavours, from clinical trials to product launch.
          </p>
          <p className="script mt-6 text-3xl">Science, spoken everywhere.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="display block text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-bevnavy transition hover:text-bevred"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="script text-3xl">Talk to us</p>
          <a
            href="mailto:info@somyatrans.com"
            className="mt-3 inline-flex items-center gap-2 text-lg font-bold text-bevred underline-offset-4 hover:underline"
          >
            <Mail className="h-5 w-5" aria-hidden /> info@somyatrans.com
          </a>
          <ul className="mt-6 space-y-4">
            {OFFICES.map((o) => (
              <li key={o.city} className="text-[14px] leading-relaxed">
                <p className="flex items-start gap-2 font-bold">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-bevred" aria-hidden /> {o.city}
                </p>
                <p className="mt-1 pl-6">{o.phone}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-bevnavy/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-[13px] font-semibold sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Somya Life Sciences — Somya Translators Pvt. Ltd.</p>
          <p>ISO 17100:2015 CERTIFIED · Life science medical translation &amp; localization</p>
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-6 text-center text-xs font-semibold text-bevnavy/60 sm:px-8">
          Hover-expand gallery inspired by{' '}
          <a
            href="https://skiper-ui.com/v1/skiper53"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-bevred"
          >
            Skiper UI — skiper53
          </a>
        </div>
      </div>
    </footer>
  )
}
