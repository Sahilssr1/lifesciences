import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Intro from '../components/sections/Intro'
import { Why } from '../components/sections/WhyIndustries'
import { FinalCta } from '../components/sections/GlobalCta'
import { Reveal } from '../components/Reveal'
import { IMG } from '../data/content'

export default function AboutPage() {
  return (
    <main>
      <section className="bg-coal dark:bg-coaldark pb-20 pt-36 text-white sm:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow text-amberdeep dark:text-amber">About us</p>
            <h1 className="display mt-4 max-w-3xl text-4xl font-extrabold sm:text-6xl">
              We started because a world where nobody understands each other is a world we could not accept.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
              Can you imagine a world where you are unable to comprehend what any other person
              is trying to say to you? It would be quite confusing. This possible communication
              gap between people around the world led to the origination of Somya Translators
              Pvt. Ltd. — a company that deals with translations in the field of healthcare.
            </p>
          </Reveal>
        </div>
      </section>

      <Intro />

      <section aria-labelledby="about-story" className="bg-white dark:bg-carddark py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 id="about-story" className="display text-3xl font-extrabold text-ink dark:text-creamtext sm:text-4xl">
              Good language, plus the technology to deliver it well.
            </h2>
            <p className="mt-5 leading-relaxed text-muted dark:text-muteddark">
              Integrating quality linguistic services with a hint of cutting-edge technology
              helps us achieve our targets and goals. Despite the fact that the market is
              inundated with agencies that provide translation services, only a few cater to
              the medical field, specifically. Our team comprises professionals who are highly
              qualified and are up to date with events related to the pharmaceutical and health
              sector.
            </p>
            <p className="mt-4 leading-relaxed text-muted dark:text-muteddark">
              Over the decade, Somya Life Sciences has experience in numerous distinctive sorts
              of document translation services — for legal, telecom, medical, technical,
              aviation, tourism, financial and others. Apart from it we also provide website
              and software localization, subtitling, interpretation and desktop publishing
              services. We provide error-free translation of any documents into over 100
              languages such as Spanish, French, German, Japanese and Portuguese, and have a
              global network of qualified native translators.
            </p>
            <Link
              to="/services"
              className="mt-6 inline-flex items-center gap-2 font-display text-[15px] font-bold text-amberdeep dark:text-amber hover:text-amberdeep dark:text-amber"
            >
              See what we do <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl">
              <img
                src={IMG.clinical}
                alt="Scientist working with samples in a laboratory"
                loading="lazy"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <Why />
      <FinalCta />
    </main>
  )
}
