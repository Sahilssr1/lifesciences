import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV } from '../data/content'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const atTop = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  const solid = scrolled || !atTop || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-navy shadow-[0_10px_40px_-18px_rgba(11,26,44,0.7)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Somya Life Sciences — home">
          <span className="flex items-center rounded-md bg-white px-2.5 py-1.5">
            <img src="/logo.png" alt="Somya Translators Pvt. Ltd. logo" className="h-9 w-auto" />
          </span>
          <span className="hidden leading-tight text-white sm:block">
            <span className="block font-display text-[15px] font-extrabold tracking-wide">
              SOMYA LIFE SCIENCES
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.18em] text-white/60">
              ISO 9001:2015 CERTIFIED
            </span>
          </span>
        </Link>

        {/* Desktop nav only from xl (1280px) up: at 1024–1279px the six links +
            long CTA do not fit beside the logo, so the drawer is used instead. */}
        <nav className="hidden items-center gap-6 whitespace-nowrap xl:flex" aria-label="Primary">
          {NAV.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `group relative shrink-0 whitespace-nowrap pb-1 text-[13.5px] font-semibold tracking-wide text-white/85 transition hover:text-white ${
                  isActive && !item.to.includes('#') ? 'text-white' : ''
                }`
              }
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-teal transition-transform duration-300 group-hover:scale-x-100" />
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-teal px-5 py-2.5 text-[13.5px] font-bold text-white transition hover:bg-blue xl:inline-flex"
          >
            Contact Our Experts <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/10 xl:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-navy xl:hidden"
            aria-label="Mobile"
          >
            <div className="space-y-1 px-5 pb-6 pt-2">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    to={item.to}
                    className="flex items-center justify-between border-b border-white/10 py-3.5 font-display text-lg font-bold text-white"
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 text-teal" aria-hidden />
                  </Link>
                </motion.div>
              ))}
              <p className="pt-4 text-sm text-white/60">
                New Delhi · Mumbai · Noida — 24×7 coordination, worldwide.
              </p>
              <a
                href="mailto:info@somyatrans.com"
                className="mt-2 inline-block text-sm font-semibold text-teal"
              >
                info@somyatrans.com
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
