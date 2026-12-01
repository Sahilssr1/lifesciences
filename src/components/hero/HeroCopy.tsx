import { motion } from 'framer-motion'
import { ArrowRight, Microscope } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EASE } from './Protected'

// Centre copy of the wave hero. Same translation line and
// placement as the somya-lifescience-new hero (where it sat under
// the giant SOMYA / LIFE SCIENCES type — that type is removed here
// at the owner's request), followed by the site's two existing
// CTAs, kept so the hero's links don't disappear.
export default function HeroCopy({ reduce }: { reduce: boolean }) {
  return (
    <div className="pointer-events-none relative z-20 flex flex-col items-center px-4 text-center md:absolute md:inset-x-0 md:top-[100px] md:bottom-[9svh] md:justify-center">
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8, ease: EASE }}
        className="pointer-events-auto max-w-[330px] text-center text-[15px] font-semibold leading-snug text-bevnavy sm:max-w-[480px] md:max-w-[680px] md:text-[22px]"
      >
        Quick and accurate translation services in{' '}
        <span className="whitespace-nowrap text-bevred">up to 100 languages</span> — for clinical trials, regulatory
        affairs &amp; medical devices.
      </motion.p>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8, ease: EASE }}
        className="pointer-events-auto mt-6 flex flex-wrap items-center justify-center gap-3"
      >
        <Link to="/services" className="btn btn-red-on-cream group">
          Explore Our Solutions
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </Link>
        <Link
          to="/#expertise"
          className="btn group border-2 border-bevnavy bg-white/70 text-bevnavy backdrop-blur-sm transition-colors duration-300 hover:bg-bevnavy hover:text-creamtext"
        >
          <Microscope className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12" aria-hidden />
          Discover Our Research
        </Link>
      </motion.div>
    </div>
  )
}
