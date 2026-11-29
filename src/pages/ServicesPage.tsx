import { ServicesCarousel, ServicesList } from '../components/sections/Services'
import { FinalCta } from '../components/sections/GlobalCta'
import { Reveal } from '../components/Reveal'
import { Rings } from '../components/Royal'

/** /services — hero with concentric rings + "OUR SERVICES", the same
 * red carousel as the homepage, then 9 services as filter chips +
 * full list with descriptions. */
export default function ServicesPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-bevred pb-20 pt-40 text-creamtext sm:pt-48">
        <Rings />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="script text-[2.2rem] text-creamtext sm:text-[2.6rem]">What we do</p>
            <h1 className="display distress mt-2 max-w-4xl text-[clamp(2.8rem,7vw,6rem)] leading-[0.92] text-creamtext">
              Our Services
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-creamtext/90">
              Translation for the documents that decide things. By emphasizing customer
              satisfaction, we have always achieved our targets and intend to continue doing so.
              Quality and affordability do not go hand in hand, and that is where we come in.
            </p>
          </Reveal>
        </div>
      </section>
      <ServicesCarousel />
      <ServicesList />
      <FinalCta />
    </main>
  )
}
