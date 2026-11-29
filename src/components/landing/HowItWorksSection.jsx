import { ChevronRight } from '@/components/common/Icon'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'
import { howItWorks } from '@/data/landing'

export default function HowItWorksSection() {
  return (
    <section id="how" className="bg-ivory py-20 sm:py-24">
      <div className="container-shell">
        <SectionIntro
          eyebrow="How it works"
          title="A simple path to a beautifully run salon."
          description="Three composed steps take you from first setup to a clearer, more confident business."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {howItWorks.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08} className="relative">
              <div className="h-full overflow-hidden rounded-panel border border-charcoal/10 bg-white p-3 shadow-soft transition-shadow hover:shadow-lift">
                <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-rose">
                  <img
                    src={step.image}
                    alt={`${step.title} illustrated with salon photography`}
                    loading="lazy"
                    decoding="async"
                    width={step.image.includes('hero-beauty-portrait') ? 1000 : 1200}
                    height={step.image.includes('hero-beauty-portrait') ? 1250 : 800}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-pill border border-ivory/40 bg-ivory/90 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-burgundy">
                    STEP {step.number}
                  </span>
                </div>
                <div className="px-3 pb-3 pt-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                    <step.icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-charcoal">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/55">{step.description}</p>
                </div>
              </div>
              {index < howItWorks.length - 1 && (
                <span className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-champagne/40 bg-ivory text-champagne-dark md:flex">
                  <ChevronRight className="h-4 w-4" />
                </span>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
