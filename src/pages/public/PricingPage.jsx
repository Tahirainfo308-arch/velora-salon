import { ArrowUpRight, Check } from 'lucide-react'
import { Badge, Button, Card, PageHeader } from '@/components/common'

const plans = [
  {
    name: 'Atelier',
    price: '$49',
    cadence: 'per month',
    description: 'For independent stylists and intimate studios.',
    features: ['Up to 2 staff members', 'Unlimited appointments', 'Client profiles', 'Basic reporting'],
    featured: false,
  },
  {
    name: 'Maison',
    price: '$89',
    cadence: 'per month',
    description: 'For growing salons with a busy daily book.',
    features: ['Up to 10 staff members', 'Online booking page', 'Payments and expenses', 'Advanced analytics'],
    featured: true,
  },
  {
    name: 'Group',
    price: 'Custom',
    cadence: 'tailored',
    description: 'For multi-location beauty groups and ateliers.',
    features: ['Unlimited locations', 'Team permissions', 'Dedicated onboarding', 'Priority support'],
    featured: false,
  },
]

export default function PricingPage() {
  return (
    <section className="container-shell py-16 sm:py-20">
      <PageHeader
        eyebrow="Pricing"
        title="Considered plans, without surprises"
        description="Simple foundations for salons of every size. Pricing shown here is a UI placeholder for the frontend phase."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`flex h-full flex-col p-7 ${plan.featured ? 'border-champagne shadow-lift' : ''}`}
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl text-charcoal">{plan.name}</h2>
              {plan.featured && <Badge tone="gold">Most loved</Badge>}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/55">{plan.description}</p>
            <div className="mt-8 flex items-end gap-2">
              <span className="font-display text-4xl text-burgundy">{plan.price}</span>
              <span className="pb-1 text-xs text-charcoal/40">{plan.cadence}</span>
            </div>
            <div className="my-7 h-px w-full bg-charcoal/10" />
            <ul className="flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-charcoal/65">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                    <Check className="h-3 w-3" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              as="a"
              href="/onboarding"
              variant={plan.featured ? 'primary' : 'outline'}
              className="mt-9 w-full"
              rightIcon={ArrowUpRight}
            >
              Get started
            </Button>
          </Card>
        ))}
      </div>
    </section>
  )
}
