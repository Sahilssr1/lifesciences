import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

/**
 * Shared Lenis instance (smooth scrolling, used by the services
 * carousel scroll-zoom and section reveals). Created once in App.tsx. Skipped entirely when the user
 * prefers reduced motion.
 */
let lenis: Lenis | null = null

export function initLenis(): Lenis | null {
  if (lenis) return lenis
  if (typeof window === 'undefined') return null
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null
  lenis = new Lenis({ autoRaf: true, lerp: 0.1, smoothWheel: true, anchors: true })
  // Keep GSAP ScrollTrigger in sync with Lenis smooth scrolling.
  lenis.on('scroll', ScrollTrigger.update)
  return lenis
}

export function destroyLenis() {
  lenis?.destroy()
  lenis = null
}

/** Scroll to a selector through Lenis when it exists, else natively. */
export function scrollToTarget(selector: string) {
  const el = document.querySelector(selector)
  if (!el) return
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: -76 })
  } else {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true })
  } else {
    window.scrollTo(0, 0)
  }
}
