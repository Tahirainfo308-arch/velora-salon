import { Link } from '@/lib/router'
import { ArrowUpRight, Check } from '@/components/common/Icon'
import { Badge, Button, Card } from '@/components/common'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'
import { plans } from '@/data/landing'

const planRoutes = {
  Starter: '/register',
  Professional: '/register',
  Enterprise: '/contact',
}

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-ivory py-20 sm:py-24">
      <div className="container-shell">
        <SectionIntro
          eyebrow="Pricing"
          title="Considered plans for every stage."
          description="Clear foundations for independent stylists, growing salons and multi-location beauty groups."
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.07} className="h-full">
              <Card
                className={`relative flex h-full flex-col overflow-hidden p-7 sm:p-8 ${
                  plan.featured
                    ? 'border-burgundy/40 shadow-lift ring-1 ring-champagne/30'
                    : 'transition-shadow hover:shadow-lift'
                }`}
              >
                {plan.featured && (
                  <>
                    <span className="absolute inset-x-0 top-0 h-1 bg-champagne" />
                    <Badge tone="burgundy" className="absolute right-6 top-6">
                      Most chosen
                    </Badge>
                  </>
                )}

                <h3 className="font-display text-2xl text-charcoal">{plan.name}</h3>
                <p className="mt-3 min-h-[42px] text-sm leading-relaxed text-charcoal/55">
                  {plan.description}
                </p>
                <div className="mt-7 flex items-end gap-2">
                  <span className="font-display text-4xl text-burgundy">{plan.price}</span>
                  <span className="pb-1 text-xs text-charcoal/40">{plan.cadence}</span>
                </div>
                <div className="my-7 h-px w-full bg-charcoal/10" />
                <ul className="flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-charcoal/65">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                        <Check className="h-3 w-3" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  as={Link}
                  to={planRoutes[plan.name]}
                  variant={plan.featured ? 'primary' : 'outline'}
                  className="mt-9 w-full"
                  rightIcon={ArrowUpRight}
                >
                  {plan.cta}
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-[10px] uppercase tracking-[0.18em] text-charcoal/35">
          Thoughtful plans for every stage of your salon journey
        </p>
      </div>
    </section>
  )
}
