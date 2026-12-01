// Extracted VERBATIM from src/components/sections/Hero.tsx
// (2026-11-30) so the cinematic hero can import and reuse the
// protected component exactly as it exists — no recreation, no
// redesign. Any change here must be treated as a change to the
// protected component itself.
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export const FOCUS_WORDS = ['Clinical Trials', 'Regulatory', 'Medical Devices'] as const

export default function RotatingFocus({ reduce, align }: { reduce: boolean; align: 'end' | 'center' }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % FOCUS_WORDS.length), 3000)
    return () => window.clearInterval(id)
  }, [reduce])

  return (
    <div
      className={`mt-3 flex items-center gap-2 whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.18em] text-bevred ${
        align === 'end' ? 'justify-end' : 'justify-center'
      }`}
    >
      <span className="text-bevnavy/60">Focus</span>
      <span className="relative inline-block min-w-[9ch] text-left">
        <AnimatePresence mode="wait">
          <motion.span
            key={FOCUS_WORDS[index]}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="inline-block border-b-2 border-bevred pb-0.5"
          >
            {FOCUS_WORDS[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  )
}
