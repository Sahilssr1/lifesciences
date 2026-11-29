import { lazy, Suspense } from 'react'
import Hero from '../components/sections/Hero'
import Intro from '../components/sections/Intro'
import Expertise from '../components/sections/Expertise'
import Services from '../components/sections/Services'
import { Why, Industries } from '../components/sections/WhyIndustries'
import { Global, FinalCta } from '../components/sections/GlobalCta'

// Collage is heavy / below the fold — load it lazily.
const ImageCollage = lazy(() => import('../components/ImageCollage'))

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <Expertise />
      <Suspense fallback={<div className="bg-soft py-24 text-center text-sm text-muted">Loading visual story…</div>}>
        <ImageCollage />
      </Suspense>
      <Services />
      <Why />
      <Industries />
      <Global />
      <FinalCta />
    </main>
  )
}
