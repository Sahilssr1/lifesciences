import { motion } from 'framer-motion'
import IsoBadge from './IsoBadge'
import FocusRotator from './FocusRotator'

export const EASE = [0.22, 1, 0.36, 1] as const

// ─────────────────────────────────────────────────────────────
// The two PROTECTED hero components — the ISO 17100:2015
// badge and the "Bridging Science, Language & Global
// Healthcare." tagline with its rotating focus line — placed
// exactly as in the existing hero (same positions, same
// entrance animations, same responsive behaviour).
//
// They live in their own interface layer: nothing in the
// cinematic scroll timeline touches them, so their internal
// animations (rotating ring text, 3 s focus rotation, red
// underline) run uninterrupted through the whole sequence.
// The ONLY change from the previous hero: the old scroll
// fade-out is gone, because the brief requires both to remain
// visible and unobstructed for the entire pinned sequence.
// ─────────────────────────────────────────────────────────────

/** lg+ placements: badge top-left, tagline + focus bottom-right (moved down 2026-12-01; on a
 * frosted backing since 2026-12-01 — the wave's dark band sweeps behind
 * it and made the focus line hard to read). */
export function ProtectedSides({ reduce }: { reduce: boolean }) {
  return (
    <>
      <div className="absolute left-[4.5%] top-[128px] z-30 hidden lg:block">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
        >
          <IsoBadge size={150} reduce={reduce} />
        </motion.div>
      </div>

      <div className="absolute bottom-[12svh] right-[4.5%] z-30 hidden max-w-[280px] rounded-2xl bg-white/60 px-4 py-3 text-right shadow-[0_10px_30px_-18px_rgba(33,109,159,0.5)] backdrop-blur-md lg:block">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8, ease: EASE }}
        >
          <p className="text-[17px] font-semibold leading-snug text-bevnavy">
            Bridging Science, Language &amp; Global Healthcare.
          </p>
          <FocusRotator reduce={reduce} align="end" />
        </motion.div>
      </div>
    </>
  )
}

/** Below-lg placements (also serves as the MobileHero
 * protected composition): flow row with badge + tagline +
 * centred focus on small screens; on md the badge stacks at
 * the left and the tagline sits top-right. Verbatim layout
 * from the existing hero. */
export function ProtectedFlow({ reduce }: { reduce: boolean }) {
  return (
    <>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.7, ease: EASE }}
        className="relative z-30 mx-auto flex max-w-xl flex-wrap items-center justify-center gap-3 px-5 pb-5 pt-4 text-center md:absolute md:left-[4%] md:right-auto md:top-[118px] md:max-w-[220px] md:flex-col md:items-start md:gap-3 md:p-0 md:text-left lg:hidden"
      >
        <IsoBadge size={92} reduce={reduce} />
        <div className="md:hidden">
          <p className="max-w-[210px] text-left text-[14.5px] font-semibold leading-snug text-bevnavy">
            Bridging Science, Language &amp; Global Healthcare.
          </p>
        </div>
        <div className="w-full md:hidden">
          <FocusRotator reduce={reduce} align="center" />
        </div>
      </motion.div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.7, ease: EASE }}
        className="absolute bottom-[12svh] right-[4%] z-30 hidden max-w-[230px] rounded-2xl bg-white/60 px-3.5 py-2.5 text-right backdrop-blur-md md:block lg:hidden"
      >
        <p className="text-[15px] font-semibold leading-snug text-bevnavy">
          Bridging Science, Language &amp; Global Healthcare.
        </p>
        <FocusRotator reduce={reduce} align="end" />
      </motion.div>
    </>
  )
}
