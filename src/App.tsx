import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import { ThemeProvider } from './theme'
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
  // Lenis smooth scrolling (Skiper17 card stack). Skipped when the user
  // prefers reduced motion — see lib/lenis.ts.
  useEffect(() => {
    initLenis()
    return () => destroyLenis()
  }, [])
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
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
    </ThemeProvider>
  )
}
