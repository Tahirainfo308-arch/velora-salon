import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Minus, Sparkles } from 'lucide-react'
import { Badge, Button, Card, FaqAccordion, Table } from '@/components/common'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'
import { plans } from '@/data/landing'
import { cn } from '@/utils/cn'

const yearlyPrices = {
  Starter: '$0',
  Professional: '$790',
  Enterprise: 'Custom',
}

const pricingFaqs = [
  {
    question: 'Can I change plans later?',
    answer:
      'Yes. The plan structure is designed for growth, so you can move from Starter to Professional or Enterprise as your team and locations expand.',
  },
  {
    question: 'Is a card required to start?',
    answer:
      'No. This is a frontend concept; no payment details are collected and no account is created at this stage.',
  },
  {
    question: 'What does the yearly option include?',
    answer:
      'The yearly view shows two months included for Professional, presented as a simple demo price for this frontend experience.',
  },
  {
    question: 'Does Enterprise support multiple locations?',
    answer:
      'Yes. Enterprise is structured for multi-location teams with custom permissions, dedicated onboarding and priority support.',
  },
  {
    question: 'Are these real prices?',
    answer:
      'No. All pricing is realistic frontend demo data used to show the monthly and yearly interaction states.',
  },
]

const comparisonColumns = [
  { header: 'Included', accessor: 'feature', className: 'font-medium text-charcoal' },
  {
    header: 'Starter',
    accessor: 'starter',
    render: (row) => <PlanValue value={row.starter} />,
  },
  {
    header: 'Professional',
    accessor: 'professional',
    headerClassName: 'text-burgundy',
    render: (row) => <PlanValue value={row.professional} />,
  },
  {
    header: 'Enterprise',
    accessor: 'enterprise',
    render: (row) => <PlanValue value={row.enterprise} />,
  },
]

const comparisonData = [
  { feature: 'Team members', starter: 'Up to 2', professional: 'Up to 15', enterprise: 'Unlimited' },
  { feature: 'Unlimited appointments', starter: true, professional: true, enterprise: true },
  { feature: 'Client profiles', starter: true, professional: true, enterprise: true },
  { feature: 'Online booking page', starter: false, professional: true, enterprise: true },
  { feature: 'Payments and expenses', starter: false, professional: true, enterprise: true },
  { feature: 'Advanced analytics', starter: false, professional: true, enterprise: true },
  { feature: 'Automated reminders', starter: false, professional: true, enterprise: true },
  { feature: 'Custom permissions', starter: false, professional: false, enterprise: true },
  { feature: 'Dedicated onboarding', starter: false, professional: false, enterprise: true },
  { feature: 'Priority support', starter: false, professional: false, enterprise: true },
]

function PlanValue({ value }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-2 font-medium text-burgundy">
        <Check className="h-4 w-4" />
        Included
      </span>
    )
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-2 text-charcoal/35">
        <Minus className="h-3.5 w-3.5" />
        Not included
      </span>
    )
  }
  return <span>{value}</span>
}

export default function PricingPage() {
  const [cycle, setCycle] = useState('monthly')
  const yearly = cycle === 'yearly'

  return (
    <>
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-20">
        <div className="absolute -right-36 -top-36 h-80 w-80 rounded-full border border-rose" aria-hidden="true" />
        <div className="container-shell relative mx-auto max-w-4xl text-center">
          <p className="eyebrow flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-champagne" />
            Pricing
            <span className="h-px w-8 bg-champagne" />
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.06] text-charcoal sm:text-6xl">
            Considered plans, <span className="text-burgundy">without surprises.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-charcoal/60">
            Start quietly, grow confidently. Every plan includes the essentials of a beautifully
            managed salon day, with room for everything that comes next.
          </p>

          <div className="mt-10 inline-flex items-center rounded-pill border border-charcoal/10 bg-white p-1 shadow-soft">
            {[
              { value: 'monthly', label: 'Monthly' },
              { value: 'yearly', label: 'Yearly' },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setCycle(option.value)}
                aria-pressed={cycle === option.value}
                className={cn(
                  'rounded-pill px-5 py-2 text-xs font-medium transition-colors',
                  cycle === option.value
                    ? 'bg-burgundy text-ivory shadow-soft'
                    : 'text-charcoal/55 hover:text-charcoal',
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-charcoal/45">
            {yearly ? 'Yearly view · two months included on Professional' : 'Monthly view · change at any time'}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const price = yearly ? yearlyPrices[plan.name] : plan.price
            const cadence = yearly ? 'per year' : plan.cadence
            return (
              <Reveal key={plan.name} delay={index * 0.06}>
                <Card
                  className={cn(
                    'flex h-full flex-col p-7',
                    plan.featured && 'border-champagne shadow-lift',
                  )}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-display text-2xl text-charcoal">{plan.name}</h2>
                    {plan.featured && <Badge tone="gold">Most loved</Badge>}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/55">{plan.description}</p>
                  <div className="mt-8 flex items-end gap-2">
                    <span className="font-display text-4xl text-burgundy">{price}</span>
                    <span className="pb-1 text-xs text-charcoal/40">{cadence}</span>
                  </div>
                  {yearly && plan.name === 'Professional' && (
                    <p className="mt-2 text-xs font-medium text-emerald-700">Save $158 per year</p>
                  )}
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
                    as={Link}
                    to={plan.name === 'Enterprise' ? '/contact' : '/onboarding'}
                    variant={plan.featured ? 'primary' : 'outline'}
                    className="mt-9 w-full"
                    rightIcon={ArrowUpRight}
                  >
                    {plan.cta}
                  </Button>
                </Card>
              </Reveal>
            )
          })}
        </div>
        <p className="mt-6 text-center text-xs text-charcoal/40">
          Demo pricing only — no payment or account is created in this frontend experience.
        </p>
      </section>

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-shell">
          <SectionIntro
            eyebrow="Compare plans"
            title="Every detail, side by side."
            description="A clear view of what is included as your salon grows."
            align="center"
          />
          <Reveal className="mt-12">
            <Card className="overflow-hidden">
              <Table columns={comparisonColumns} data={comparisonData} />
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <SectionIntro
            eyebrow="FAQ"
            title="A few pricing notes."
            description="The essentials before you begin."
          />
          <FaqAccordion items={pricingFaqs} />
        </div>
      </section>

      <section className="bg-burgundy py-20 text-ivory sm:py-24">
        <div className="container-shell">
          <Reveal className="relative overflow-hidden rounded-panel border border-ivory/15 px-7 py-14 text-center sm:px-14">
            <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full border border-ivory/10" aria-hidden="true" />
            <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-champagne/20" aria-hidden="true" />
            <div className="relative">
              <Sparkles className="mx-auto h-5 w-5 text-champagne-light" />
              <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">Begin at your own pace.</h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ivory/60">
                Explore the full experience with demo data, then choose the plan that matches the way
                your salon works.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Button as={Link} to="/register" variant="warm" size="lg" rightIcon={ArrowRight}>
                  Get started
                </Button>
                <Button
                  as={Link}
                  to="/contact"
                  variant="ghost"
                  size="lg"
                  className="border border-ivory/20 text-ivory hover:bg-ivory/10 hover:text-ivory"
                >
                  Speak with our team
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
