import Hero from '../components/sections/Hero'
import Intro from '../components/sections/Intro'
import Expertise from '../components/sections/Expertise'
import Services from '../components/sections/Services'
import ImageCollage from '../components/ImageCollage'
import { Why, Industries } from '../components/sections/WhyIndustries'
import { Global, FinalCta } from '../components/sections/GlobalCta'

// Collage is imported statically: lazy-loading it caused a
// "Loading visual story…" flash below the fold on first paint.
export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <Expertise />
      <ImageCollage />
      <Services />
      <Why />
      <Industries />
      <Global />
      <FinalCta />
    </main>
  )
}
