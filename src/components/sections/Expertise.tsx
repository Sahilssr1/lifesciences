import { ArrowDown } from 'lucide-react'
import ExpertiseCardStack from '../ExpertiseCardStack'
import { Reveal } from '../Reveal'

/**
 * Our Expertise — now a Skiper17-style sticky card stack (hand-built,
 * see ExpertiseCardStack.tsx): as you scroll, each card sticks, then
 * scales down slightly and rotates a few degrees as the next card
 * slides over it (GSAP ScrollTrigger + Lenis). Mobile and
 * prefers-reduced-motion get a plain stacked list instead.
 */
export default function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="bg-pine py-16 text-white sm:py-20 dark:bg-pinedark">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="eyebrow text-teallight">C — Our expertise</p>
            <h2
              id="expertise-heading"
              className="display mt-4 max-w-2xl text-4xl font-extrabold sm:text-5xl"
            >
              Seven fields. One promise: nothing lost in translation.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-white/70">
              We provide translation services for diverse LifeScience areas including
              biotechnology, food processing, pharmaceuticals and biomedicine — for
              pharmaceutical, biotech, bio-pharmaceutical, clinical trials, regulatory, contract
              research, manufacturing, diagnostic and medical device organizations.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teallight">
              <ArrowDown className="h-4 w-4" aria-hidden /> Scroll — each field stacks as you go
            </p>
          </Reveal>
        </div>

        <ExpertiseCardStack />

        {/* Verified facts only, under the stack. */}
        <div className="mt-12 border-t border-white/12 pt-6 sm:mt-16">
          <p className="text-sm font-bold tracking-wide text-teallight">ISO 9001:2015 CERTIFIED</p>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/70">
            Up to 100 languages, with native-speaker review on every project — and a free
            quote within 3 hours.
          </p>
        </div>
      </div>
    </section>
  )
}
