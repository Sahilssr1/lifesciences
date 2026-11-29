import Services from '../components/sections/Services'
import Expertise from '../components/sections/Expertise'
import { FinalCta } from '../components/sections/GlobalCta'
import { Reveal } from '../components/Reveal'

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-coal dark:bg-coaldark pb-20 pt-36 text-white sm:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow text-amberdeep dark:text-amber">Services</p>
            <h1 className="display mt-4 max-w-3xl text-4xl font-extrabold sm:text-6xl">
              Translation for the documents that decide things.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
              By emphasizing customer satisfaction, we have always achieved our targets and
              intend to continue doing so. Quality and affordability do not go hand in hand,
              and that is where we come in.
            </p>
          </Reveal>
        </div>
      </section>
      <Services />
      <Expertise />
      <FinalCta />
    </main>
  )
}
