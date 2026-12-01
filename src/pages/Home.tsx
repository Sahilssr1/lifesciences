import Hero from '../components/sections/Hero'
import StatsBar from '../components/sections/StatsBar'
import Intro from '../components/sections/Intro'
import Solutions from '../components/sections/Solutions'
import Expertise from '../components/sections/Expertise'
import { ServicesCarousel } from '../components/sections/Services'
import ImageCollage from '../components/ImageCollage'
import { Industries } from '../components/sections/WhyIndustries'
import { Global, FinalCta } from '../components/sections/GlobalCta'

// Sections meet on straight edges (wavy dividers removed 2026-12-01).
// "Why choose Somya" lives on the About page only (moved 2026-12-01).
// Royal Bev homepage order: Hero → About intro → Services carousel
// (red) → Expertise (red) → Visual Story → Industries (red) →
// Global Reach → Final CTA (red) → Footer (cream).
export default function Home() {
  return (
    <main>
      <Hero />
      <StatsBar />
      <Intro />
      <Solutions />
      <ServicesCarousel />
      <Expertise />
      <ImageCollage />
      <Industries />
      <Global />
      <FinalCta />
    </main>
  )
}
