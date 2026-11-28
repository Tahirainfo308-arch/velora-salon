import { Card } from '@/components/common'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'
import { features } from '@/data/landing'

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-ivory py-20 sm:py-24">
      <div className="container-shell">
        <SectionIntro
          eyebrow="Considered features"
          title="Everything you need. Nothing you don’t."
          description="Six thoughtfully composed capabilities that replace scattered tools with one calm, capable system."
          align="center"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.05}>
              <Card className="group h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:border-champagne/50 hover:shadow-lift">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose/60 text-burgundy transition-colors group-hover:bg-burgundy group-hover:text-ivory">
                    <feature.icon className="h-5 w-5" />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/30">
                    {feature.meta}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-xl leading-snug text-charcoal">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/55">{feature.description}</p>
                <div className="mt-7 h-px w-full bg-charcoal/10 transition-colors group-hover:bg-champagne/40" />
                <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-champagne-dark">
                  Included in VELORA
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
