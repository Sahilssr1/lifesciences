import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import { destroyLenis, initLenis, scrollToTarget, scrollToTop } from './lib/lenis'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      scrollToTarget(hash)
    } else {
      scrollToTop()
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  // Single cream theme — no dark mode (Royal Bev has none). The old
  // `somya-theme` localStorage key is never read or written now; a
  // leftover value is harmless.
  // No preloader (removed 2026-11-29): the site opens straight to the
  // hero — no 0→100 count, no reveal delay. The hero's own text/blur
  // animation is the only intro motion, and it starts on load.

  // Lenis smooth scrolling. Skipped when the user prefers reduced
  // motion — see lib/lenis.ts.
  useEffect(() => {
    initLenis()
    return () => destroyLenis()
  }, [])

  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* Site-wide SVG grain / noise overlay (Royal Bev texture). */}
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[60] opacity-[0.05] mix-blend-multiply" />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
