import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { EASE } from './Protected'

// Centre intro of the hero — editorial, modern treatment (2026-12-01):
//  • eyebrow in a frosted pill with a pulsing teal dot;
//  • two-line serif headline, "Everywhere" in serif italic with a
//    blue → teal gradient; each word rises out of a mask on load;
//  • a shorter description with key phrases in semibold;
//  • a slim proof row (ISO 17100:2015 · Up to 100 languages ·
//    Native-speaker review) with check icons and hairline dividers.
// Copy uses only Somya's own claims. A soft white glow sits behind it so
// it reads clearly over the 3D wave. Reduced motion: shown immediately.

const PROOF = ['ISO 17100:2015 certified', 'Up to 100 languages', 'Native-speaker review']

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
    <div className="pointer-events-none relative z-20 flex flex-col items-center px-5 pt-6 text-center md:absolute md:inset-x-0 md:top-[100px] md:bottom-[20svh] md:justify-center md:pt-0">
      {/* readability glow behind the copy */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[150%] w-[min(1050px,125%)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(250,252,255,0.95)_0%,rgba(250,252,255,0.72)_40%,rgba(250,252,255,0)_70%)]"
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
      <h2 className="hero-serif mt-4 text-[clamp(2.7rem,min(6.6vw,10.5svh),5.8rem)] text-bevnavy">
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
        className="mt-4 max-w-[600px] text-[15px] leading-[1.65] text-bevnavy/70 sm:text-[17px]"
      >
        Life-science translation and localization for{' '}
        <span className="font-semibold text-bevnavy">clinical trials, regulatory submissions, pharmaceuticals</span> and{' '}
        <span className="font-semibold text-bevnavy">medical devices</span> — delivered by native-speaker experts in your field.
      </motion.p>

      {/* Proof row */}
      <motion.ul
        {...fade(0.8)}
        className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-bold uppercase tracking-[0.16em] text-bevnavy/75 sm:text-[12px]"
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
    </div>
  )
}
