import { motion } from 'framer-motion'

// The existing hero's studio-light background: warm key light
// behind the centre, faint navy falloff at the corners, soft
// brand-red bloom low-left and navy bloom top-right, drifting
// slowly. Copied from the existing hero; in the cinematic
// hero it paints behind the (opaque, cream-matched) WebGL
// canvas and is mirrored inside the 3D scene's backdrop.
export default function HeroBackdrop({ reduce }: { reduce: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_62%_at_50%_58%,rgba(255,253,246,0.9),rgba(233,231,220,0)_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_90%_at_50%_40%,rgba(233,231,220,0)_55%,rgba(22,35,85,0.10))]" />
      <motion.div
        animate={reduce ? undefined : { x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-[10%] bottom-[-18%] h-[40vw] w-[40vw] rounded-full bg-bevred opacity-[0.10] blur-[90px]"
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, -36, 24, 0], y: [0, 26, -18, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-[8%] top-[6%] h-[34vw] w-[34vw] rounded-full bg-bevnavy opacity-[0.08] blur-[100px]"
      />
    </div>
  )
}
