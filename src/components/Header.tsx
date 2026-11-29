import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { SERVICES } from '../data/content'

const MENU = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

/** Royal Bev header: NO conventional top bar. Transparent ~100px
 * header — hamburger far left, centred Somya logo (white chip),
 * circled "EN" badge far right (visual badge only; Somya has no
 * language toggle). On scroll the header disappears and the hamburger
 * becomes a fixed solid-red circle top-left. Click opens a full-screen
 * RED overlay menu with a functional search pill that filters the
 * service links. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setQuery('')
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open ])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SERVICES
    return SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.body.toLowerCase().includes(q) ||
        s.group.toLowerCase().includes(q),
    )
  }, [query])

  // In-header hamburger (top of page): 3 navy bars. The `bg-current`
  // prefix that used to sit on these spans is gone — two competing
  // background-color utilities made the bar colour order-dependent.
  const burger = (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label="Open menu"
      aria-expanded={open}
      className="flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[5px] transition"
    >
      <span aria-hidden className="block h-[3px] w-[30px] bg-bevnavy" />
      <span aria-hidden className="block h-[3px] w-[30px] bg-bevnavy" />
      <span aria-hidden className="block h-[3px] w-[30px] bg-bevnavy" />
    </button>
  )

  return (
    <>
      {/* Top header — hides on scroll; the red circle takes over. */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ${
          scrolled ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="mx-auto flex h-[100px] max-w-[1600px] items-center justify-between px-5 sm:px-8">
          <div className="flex w-24 justify-start">{!scrolled && burger}</div>
          <Link to="/" className="flex items-center" aria-label="Somya Life Sciences — home">
            <span className="flex items-center rounded-sm bg-white px-3 py-2 shadow-sm ring-1 ring-black/5">
              <img src="/logo.png" alt="Somya Translators Pvt. Ltd. logo" className="h-10 w-auto sm:h-12" />
            </span>
          </Link>
          <div className="flex w-24 justify-end">
            <span
              aria-hidden
              title="English"
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-bevnavy font-display text-sm tracking-wide text-bevnavy"
            >
              EN
            </span>
          </div>
        </div>
      </header>

      {/* Scrolled state: fixed solid-red circle, top-left.
          FIX 2026-11-29 (P1): rendered through a portal to document.body
          with explicit inline fixed positioning (top 16px / left 16px,
          transform none, z-index 70 above the grain overlay) so no
          ancestor transform, scroll-linked offset or stacking context
          can ever push it half above the viewport edge — the previous
          in-tree fixed div was seen half-clipped at deep scroll, which
          also hid two of its three bars. Icon is the lucide Menu glyph:
          three solid white lines, not hand-drawn spans.
          FIX 2026-11-29 round 2 (P3): on red sections the red circle
          was invisible (same red as the background) and the icon could
          read dark. The circle now has a 3px solid cream outer ring
          plus a soft drop shadow so it reads on BOTH cream and red,
          and the icon is three hand-drawn spans with explicit bg-white
          (never currentColor-dependent, never dark) — the in-header
          burger above (3 navy lines, no circle, top of page only) is
          a different state and is intentionally untouched. */}
      {scrolled &&
        !open &&
        createPortal(
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            style={{ position: 'fixed', top: 16, left: 16, zIndex: 70, transform: 'none' }}
            className="flex h-14 w-14 flex-col items-center justify-center gap-[5px] rounded-full border-[3px] border-[#f5f2e9] bg-bevred text-white shadow-[0_12px_32px_rgba(10,10,10,0.35)] transition hover:bg-bevreddeep"
          >
            <span aria-hidden className="block h-[3px] w-[26px] bg-white" />
            <span aria-hidden className="block h-[3px] w-[26px] bg-white" />
            <span aria-hidden className="block h-[3px] w-[26px] bg-white" />
          </button>,
          document.body,
        )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] overflow-y-auto bg-bevred text-creamtext"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="mx-auto flex min-h-full max-w-7xl flex-col px-5 pb-10 pt-6 sm:px-8">
              <div className="flex items-center justify-between">
                <span className="flex items-center rounded-sm bg-white px-3 py-2">
                  <img src="/logo.png" alt="Somya Translators Pvt. Ltd. logo" className="h-10 w-auto" />
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-bevreddeep text-creamtext transition hover:bg-bevnavy"
                >
                  <X className="h-7 w-7" aria-hidden />
                </button>
              </div>

              <nav aria-label="Menu" className="mt-10 flex-1">
                <ul className="space-y-1">
                  {MENU.map((item, i) => (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.06 }}
                    >
                      <Link
                        to={item.to}
                        className="display block text-[clamp(3rem,9vw,5.5rem)] leading-[1.02] text-creamtext transition hover:text-bevnavy"
                      >
                        {item.label}
                      </Link>
                      {item.label === 'Services' && (
                        <ul className="mb-4 mt-2 grid gap-x-8 gap-y-1 sm:grid-cols-2">
                          {filtered.map((s) => (
                            <li key={s.id}>
                              <Link
                                to={`/services#${s.id}`}
                                className="text-[15px] font-semibold text-creamtext/85 underline-offset-4 transition hover:text-white hover:underline"
                              >
                                {s.title}
                              </Link>
                            </li>
                          ))}
                          {filtered.length === 0 && (
                            <li className="text-[15px] text-creamtext/70">
                              No service matches “{query}”.
                            </li>
                          )}
                        </ul>
                      )}
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mt-10">
                <label className="flex items-center gap-3 rounded-full bg-creamtext px-6 py-4 text-bevnavy shadow-lg">
                  <Search className="h-5 w-5 shrink-0 text-bevred" aria-hidden />
                  <span className="sr-only">Search services</span>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search our services…"
                    className="w-full bg-transparent text-[15px] font-semibold outline-none placeholder:text-bevnavy/50"
                  />
                </label>
                <p className="mt-4 text-sm font-semibold text-creamtext/75">
                  New Delhi · Mumbai · Noida — 24×7, worldwide ·{' '}
                  <a href="mailto:info@somyatrans.com" className="underline underline-offset-4">
                    info@somyatrans.com
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
