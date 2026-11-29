import { useEffect, useRef, useState } from 'react'

/** Preloader on every page load: plain cream screen, red ST monogram
 * above a huge red number counting 0 → 100 over ~2.4s, then the page
 * reveals. Skipped (near-instant) when the user prefers reduced motion. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0)
  const done = useRef(false)
  const finish = () => {
    if (done.current) return
    done.current = true
    onDone()
  }

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reduce ? 200 : 2400
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      setN(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else window.setTimeout(finish, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      role="status"
      aria-label="Loading Somya Life Sciences"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-cream"
    >
      <img
        src="/logo.png"
        alt="Somya Translators Pvt. Ltd. logo"
        className="mb-2 h-16 w-auto sm:h-20"
      />
      <p className="display text-[38vw] leading-none text-bevred sm:text-[26vw] lg:text-[20rem]">
        {n}
      </p>
      <p className="script absolute bottom-10 text-3xl text-bevnavy">Somya Life Sciences</p>
    </div>
  )
}
