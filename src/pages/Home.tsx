import Hero from '../components/sections/Hero'
import StatsBar from '../components/sections/StatsBar'
import Intro from '../components/sections/Intro'
import Solutions from '../components/sections/Solutions'
import Expertise from '../components/sections/Expertise'
import { ServicesCarousel } from '../components/sections/Services'
import ImageCollage from '../components/ImageCollage'
import { Why, Industries } from '../components/sections/WhyIndustries'
import { Global, FinalCta } from '../components/sections/GlobalCta'
import { WaveDivider } from '../components/Royal'

// Royal Bev homepage order: Hero → About intro → Services carousel
// (red) → Expertise (red) → Visual Story → Industries (red) → Why →
// Global Reach → Final CTA (red) → Footer (cream).
export default function Home() {
  return (
    <main>
      <Hero />
      <WaveDivider from="#e9e7dc" to="#0066cc" />
      <StatsBar />
      <WaveDivider from="#0066cc" to="#e9e7dc" flip />
      <Intro />
      <Solutions />
      <WaveDivider from="#e9e7dc" to="#0066cc" />
      <ServicesCarousel />
      <Expertise />
      <WaveDivider from="#0066cc" to="#e9e7dc" flip />
      <ImageCollage />
      <Industries />
      <WaveDivider from="#0066cc" to="#e9e7dc" flip />
      <Why />
      <Global />
      <FinalCta />
    </main>
  )
}
