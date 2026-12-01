import { motion } from 'framer-motion'
import { EASE } from './Protected'

// Centre intro of the hero (2026-12-01), in the style the owner
// referenced: small uppercase company eyebrow, large editorial serif
// tagline, short centred paragraph. Copy uses only Somya's own claims
// (ISO 17100:2015, up to 100 languages, native-speaker experts, the
// life-science fields). A soft white glow sits behind it so it reads
// clearly over the 3D wave.
export default function HeroIntro({ reduce }: { reduce: boolean }) {
  const rise = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: EASE } }

  return (
    <div className="pointer-events-none relative z-20 flex flex-col items-center px-5 pt-6 text-center md:absolute md:inset-x-0 md:top-[100px] md:bottom-[14svh] md:justify-center md:pt-0">
      {/* readability glow behind the copy */}
      <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[150%] w-[min(1000px,120%)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(250,252,255,0.94)_0%,rgba(250,252,255,0.7)_38%,rgba(250,252,255,0)_70%)]" />

      <motion.p {...rise(0.15)} className="text-[12px] font-extrabold uppercase tracking-[0.28em] text-bevred sm:text-[13px]">
        Somya Life Sciences
      </motion.p>
      <motion.h2
        {...rise(0.3)}
        className="hero-serif mt-3 text-[clamp(2.6rem,6.4vw,5.4rem)] text-bevnavy"
      >
        Science, Spoken Everywhere<span className="text-bevred">.</span>
      </motion.h2>
      <motion.p
        {...rise(0.5)}
        className="mt-5 max-w-[680px] text-[15px] leading-relaxed text-bevnavy/80 sm:text-[17px]"
      >
        We help life sciences and healthcare companies reach the global market. Whether it&rsquo;s a clinical trial,
        a regulatory submission, a pharmaceutical dossier or a medical device, your documents are translated by
        native-speaker experts in your field — ISO 17100:2015 certified, in up to 100 languages.
      </motion.p>
    </div>
  )
}
