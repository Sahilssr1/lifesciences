import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Intro from '../components/sections/Intro'
import { Why } from '../components/sections/WhyIndustries'
import { FinalCta } from '../components/sections/GlobalCta'
import { Reveal } from '../components/Reveal'
import { IMG } from '../data/content'

/** /about — Royal Bev About style. Script "Our story", huge heading,
 * red subline, then stacked blocks from the existing About content
 * (intro, Steiner quote, team, Why themes) and full-bleed lab
 * photography with huge navy headings overlapping. NO timeline —
 * Somya has no dates. */
export default function AboutPage() {
  return (
    <main>
      <section className="bg-bevred pb-20 pt-40 text-creamtext sm:pt-48">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="script text-[2.2rem] text-creamtext sm:text-[2.6rem]">Our story</p>
            <h1 className="display mt-2 max-w-5xl text-[clamp(2.8rem,7vw,6rem)] leading-[0.92] text-creamtext">
              Bridging Science, Language &amp; Global Healthcare
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-semibold leading-relaxed text-creamtext/90">
              Can you imagine a world where you are unable to comprehend what any other person
              is trying to say to you? It would be quite confusing. This possible communication
              gap between people around the world led to the origination of Somya Translators
              Pvt. Ltd. — a company that deals with translations in the field of healthcare.
            </p>
          </Reveal>
        </div>
      </section>

      <Intro showAboutButton={false} />

      <section aria-labelledby="about-story" className="relative overflow-hidden bg-cream pb-20">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <h2
                id="about-story"
                className="display text-[clamp(2.4rem,5vw,4rem)] text-bevnavy"
                // inline: the unlayered .display rule (0.9) beats leading-*,
                // which crushed the wrapped lines together.
                style={{ lineHeight: 1.02 }}
              >
                Good language, plus the technology to deliver it well.
              </h2>
              <p className="mt-6 leading-relaxed text-bevnavy/85">
                Integrating quality linguistic services with a hint of cutting-edge technology
                helps us achieve our targets and goals. Despite the fact that the market is
                inundated with agencies that provide translation services, only a few cater to
                the medical field, specifically. Our team comprises professionals who are highly
                qualified and are up to date with events related to the pharmaceutical and health
                sector.
              </p>
              <p className="mt-4 leading-relaxed text-bevnavy/85">
                Over the decade, Somya Life Sciences has experience in numerous distinctive sorts
                of document translation services — for legal, telecom, medical, technical,
                aviation, tourism, financial and others. Apart from it we also provide website
                and software localization, subtitling, interpretation and desktop publishing
                services. We provide error-free translation of any documents into over 100
                languages such as Spanish, French, German, Japanese and Portuguese, and have a
                global network of qualified native translators.
              </p>
              <Link to="/services" className="btn btn-red-on-cream mt-8">
                See what we do <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative">
                <div className="overflow-hidden border-2 border-bevnavy">
                  <img
                    src={IMG.clinical}
                    alt="Scientist working with samples in a laboratory"
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                {/* Caption BELOW the photo (it used to hang over the
                    image's bottom edge and print across the picture). */}
                <p
                  aria-hidden
                  className="display pointer-events-none mt-4 select-none text-[clamp(2rem,4.4vw,3.4rem)] text-bevred"
                  style={{ lineHeight: 1 }}
                >
                  The work, up close
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Full-bleed lab photography with a huge navy heading overlapping. */}
      <section aria-label="Laboratory photography" className="relative overflow-hidden">
        <img
          src={IMG.hero}
          alt="Scientist working in a laboratory"
          loading="lazy"
          width={2000}
          height={1200}
          className="h-[70svh] w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cream via-cream/60 to-transparent pb-6 pt-24">
          <p className="display mx-auto max-w-7xl px-5 text-[clamp(2.4rem,6vw,5rem)] text-bevnavy sm:px-8" style={{ lineHeight: 1.02 }}>
            The science stays exact. In every language.
          </p>
        </div>
      </section>

      <Why />
      <FinalCta />
    </main>
  )
}
