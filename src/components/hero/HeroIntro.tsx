import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { EASE } from './Protected'

// Centre intro of the hero — editorial, modern treatment (2026-12-01):
//  • eyebrow in a frosted pill with a pulsing teal dot;
//  • two-line serif headline, "Everywhere" in serif italic with a
//    blue → teal gradient; each word rises out of a mask on load;
//  • a shorter description with key phrases in semibold;
//  • a slim proof row (ISO 17100:2015 · Up to 100 languages ·
//    Native-speaker review) with check icons and hairline dividers;
//  • tall desktop (≥768px wide AND ≥780px tall): a second description
//    sentence and a 'Specialist fields' row of the seven expertise
//    areas — fills the desktop gap without crowding short laptops.
// Copy uses only Somya's own claims. A soft white glow sits behind it so
// it reads clearly over the 3D wave. Reduced motion: shown immediately.

const PROOF = ['ISO 17100:2015 certified', 'Up to 100 languages', 'Native-speaker review']
/** The seven expertise fields (from the Seven Fields section). */
const FIELDS = ['Clinical Trials', 'Pharmaceuticals', 'Biotechnology', 'Biomedicine', 'Medical Devices', 'Regulatory', 'Diagnostics']

function Word({ children, delay, reduce, className = '' }: { children: React.ReactNode; delay: number; reduce: boolean; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span
        className={`inline-block ${className}`}
        initial={reduce ? false : { y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function HeroIntro({ reduce }: { reduce: boolean }) {
  const fade = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: EASE } }

  return (
    <div className="pointer-events-none relative z-20 flex flex-col items-center px-5 pt-6 text-center md:absolute md:inset-x-0 md:top-[100px] md:bottom-[20svh] md:justify-center-safe md:pt-0">
      {/* readability glow behind the copy */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[160%] w-[min(1150px,130%)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(250,252,255,0.97)_0%,rgba(250,252,255,0.85)_45%,rgba(250,252,255,0)_75%)]"
      />

      {/* Eyebrow pill */}
      <motion.p
        {...fade(0.1)}
        className="inline-flex items-center gap-2.5 rounded-full border border-bevred/20 bg-white/75 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-bevred shadow-[0_8px_24px_-14px_rgba(33,109,159,0.55)] backdrop-blur-md sm:text-[12px]"
      >
        <span aria-hidden className="hero-dot h-1.5 w-1.5 rounded-full bg-[#63bacb]" />
        Somya Life Sciences
      </motion.p>

      {/* Headline */}
      <h2 className="hero-serif mt-4 text-[clamp(2.7rem,min(6.8vw,11.5svh),6.4rem)] text-bevnavy">
        <span className="block">
          <Word delay={0.2} reduce={reduce}>Science,</Word>{' '}
          <Word delay={0.3} reduce={reduce}>Spoken</Word>
        </span>
        <span className="block">
          <Word delay={0.42} reduce={reduce} className="hero-serif-accent">
            Everywhere
          </Word>
          <Word delay={0.5} reduce={reduce} className="text-[#63bacb]">
            .
          </Word>
        </span>
      </h2>

      {/* Description */}
      <motion.p
        {...fade(0.65)}
        className="mt-4 max-w-[600px] text-[15px] md:max-w-[700px] font-medium leading-[1.65] text-bevnavy sm:text-[17px]"
      >
        Life-science translation and localization for{' '}
        <span className="font-semibold text-bevnavy">clinical trials, regulatory submissions, pharmaceuticals</span> and{' '}
        <span className="font-semibold text-bevnavy">medical devices</span> — delivered by native-speaker experts in your field.{' '}
        <span className="hidden [@media(min-width:768px)_and_(min-height:780px)]:inline">
          Every project is reviewed by native speakers of the target language — and deadlines are never missed.
        </span>
      </motion.p>

      {/* Proof row */}
      <motion.ul
        {...fade(0.8)}
        className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-bold uppercase tracking-[0.16em] text-bevnavy sm:text-[12px]"
      >
        {PROOF.map((p, i) => (
          <li key={p} className="flex items-center gap-5">
            {i > 0 && <span aria-hidden className="hidden h-3.5 w-px bg-bevnavy/25 sm:block" />}
            <span className="flex items-center gap-1.5">
              <Check aria-hidden className="h-3.5 w-3.5 text-[#3f9fb8]" strokeWidth={3} />
              {p}
            </span>
          </li>
        ))}
      </motion.ul>

      {/* Specialties (md+): the seven life-science fields Somya covers. */}
      <motion.div {...fade(0.95)} className="mt-7 hidden flex-col items-center gap-3 [@media(min-width:768px)_and_(min-height:780px)]:flex">
        <span className="text-[10px] font-extrabold uppercase tracking-[0.34em] text-bevnavy/75">Specialist fields</span>
        <ul className="flex max-w-[820px] flex-wrap items-center justify-center gap-2">
          {FIELDS.map((f) => (
            <li
              key={f}
              className="rounded-full border border-bevnavy/25 bg-white/80 px-3.5 py-1.5 text-[12.5px] font-semibold text-bevnavy backdrop-blur-sm"
            >
              {f}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  )
}
