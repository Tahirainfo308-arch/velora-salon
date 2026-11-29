import { Link } from '@/lib/router'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CreditCard,
  Minus,
  Sparkles,
  Users,
} from '@/components/common/Icon'
import { Badge, Button, Card, Table } from '@/components/common'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'
import { features } from '@/data/landing'
import { cn } from '@/utils/cn'

const featureStories = [
  {
    ...features[0],
    image: '/images/salon-interior.jpg',
    points: ['Live availability', 'Waitlist handling', 'Thoughtful reminders'],
  },
  {
    ...features[1],
    image: '/images/hero-beauty-portrait.jpg',
    points: ['Visit history', 'Preference notes', 'Personalised follow-ups'],
  },
  {
    ...features[4],
    image: '/images/salon-studio.jpg',
    points: ['Daily settlements', 'Deposits and refunds', 'Clear reconciliation'],
  },
]

const previews = [
  {
    icon: CalendarDays,
    title: 'Appointment book',
    description: 'A calm daily view with every chair, specialist and service in its place.',
    value: '18',
    label: 'appointments today',
    bars: [42, 68, 54, 88, 72, 96, 64],
  },
  {
    icon: Users,
    title: 'Client profiles',
    description: 'Preferences, visit notes and retail history gathered in one refined record.',
    value: '360k+',
    label: 'client records',
    bars: [56, 74, 62, 80, 68, 92, 84],
  },
  {
    icon: CreditCard,
    title: 'Revenue insight',
    description: 'Payments, expenses and service performance presented without clutter.',
    value: '+31%',
    label: 'average revenue uplift',
    bars: [38, 52, 48, 70, 66, 82, 94],
  },
]

const comparisonColumns = [
  { header: 'Capability', accessor: 'feature', className: 'font-medium text-charcoal' },
  {
    header: 'VELORA',
    accessor: 'velora',
    headerClassName: 'text-burgundy',
    render: (row) => (
      <span className="inline-flex items-center gap-2 font-medium text-burgundy">
        <Check className="h-4 w-4" />
        {row.velora}
      </span>
    ),
  },
  {
    header: 'Manual tools',
    accessor: 'manual',
    render: (row) => <ComparisonValue>{row.manual}</ComparisonValue>,
  },
  {
    header: 'Generic software',
    accessor: 'generic',
    render: (row) => <ComparisonValue>{row.generic}</ComparisonValue>,
  },
]

const comparisonData = [
  { feature: 'Unified appointment book', velora: 'Built in', manual: 'Spreadsheets', generic: 'Fragmented' },
  { feature: 'Client preference history', velora: 'Built in', manual: 'Paper notes', generic: 'Basic fields' },
  { feature: 'Brand-led booking page', velora: 'Built in', manual: 'Not available', generic: 'Add-on' },
  { feature: 'Team performance views', velora: 'Built in', manual: 'Manual reports', generic: 'Limited' },
  { feature: 'Payments and expenses', velora: 'Connected', manual: 'Separate tools', generic: 'Partial' },
  { feature: 'Editorial client journey', velora: 'Included', manual: 'Not available', generic: 'Generic' },
]

function ComparisonValue({ children }) {
  if (children === 'Not available') {
    return (
      <span className="inline-flex items-center gap-2 text-charcoal/35">
        <Minus className="h-3.5 w-3.5" />
        {children}
      </span>
    )
  }
  return <span>{children}</span>
}

export default function FeaturesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-24">
        <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full border border-rose" aria-hidden="true" />
        <div className="container-shell relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-champagne" />
              Platform features
            </p>
            <h1 className="mt-6 max-w-2xl font-display text-5xl leading-[1.06] text-charcoal sm:text-6xl">
              Every detail, <span className="text-burgundy">beautifully in place.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/60">
              VELORA brings the entire salon day into one composed workspace — from the first booking
              to the final reconciliation, with nothing feeling like admin.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button as={Link} to="/register" variant="warm" size="lg" rightIcon={ArrowRight}>
                Start with VELORA
              </Button>
              <Button as={Link} to="/pricing" variant="outline" size="lg">
                Compare plans
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
              {['Secure cloud workspace', 'Responsive by design', 'Live salon insights'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2 text-xs text-charcoal/50">
                  <Check className="h-3.5 w-3.5 text-champagne-dark" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <Reveal className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full border border-champagne/50" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-panel border border-champagne/30 bg-white p-2 shadow-lift">
              <img
                src="/images/salon-studio.jpg"
                alt="Refined salon interior with styled workstations"
                width={1200}
                height={800}
                className="aspect-[16/11] w-full rounded-[14px] object-cover"
              />
            </div>
            <Card className="absolute -bottom-8 -left-4 w-56 p-4 sm:-left-8">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/40">
                  Today’s book
                </p>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </div>
              <p className="mt-2 font-display text-2xl text-charcoal">12 appointments</p>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ivory">
                <div className="h-full w-3/4 rounded-full bg-champagne" />
              </div>
              <p className="mt-2 text-[10px] text-charcoal/45">9 confirmed · 3 pending</p>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-shell">
          <SectionIntro
            eyebrow="Built around the day"
            title="Considered features, quietly powerful."
            description="Each capability is shaped around real salon rhythms and presented with the same care as the services you offer."
            align="center"
          />

          <div className="mt-16 space-y-20">
            {featureStories.map((story, index) => {
              const Icon = story.icon
              return (
                <Reveal key={story.title} delay={index * 0.05}>
                  <div
                    className={cn(
                      'grid items-center gap-10 lg:grid-cols-2 lg:gap-16',
                      index % 2 === 1 && 'lg:[&>*:first-child]:order-2',
                    )}
                  >
                    <div className="relative overflow-hidden rounded-panel border border-charcoal/10 bg-rose/30">
                      <img
                        src={story.image}
                        alt={`${story.title} in a refined salon setting`}
                        loading="lazy"
                        decoding="async"
                        width={story.image.includes('hero-beauty-portrait') ? 1000 : 1200}
                        height={story.image.includes('hero-beauty-portrait') ? 1250 : 800}
                        className="aspect-[5/4] w-full object-cover"
                      />
                      <span className="absolute bottom-5 left-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/50 bg-ivory/90 text-burgundy">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <div>
                      <Badge tone="gold">{story.meta}</Badge>
                      <h3 className="mt-5 font-display text-3xl leading-tight text-charcoal sm:text-4xl">
                        {story.title}
                      </h3>
                      <p className="mt-5 text-sm leading-relaxed text-charcoal/60 sm:text-base">
                        {story.description}
                      </p>
                      <ul className="mt-7 space-y-3">
                        {story.points.map((point) => (
                          <li key={point} className="flex items-center gap-3 text-sm text-charcoal/70">
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                              <Check className="h-3 w-3" />
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                      <Link
                        to="/book"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-burgundy hover:text-burgundy-dark"
                      >
                        See it in the booking journey
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-shell">
          <SectionIntro
            eyebrow="Your workspace"
            title="One view for every moving part."
            description="The dashboards that keep appointments, clients and revenue connected, ready the moment you sign in."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {previews.map((preview, index) => {
              const Icon = preview.icon
              return (
                <Reveal key={preview.title} delay={index * 0.06}>
                  <Card className="h-full p-6">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                        <Icon className="h-4 w-4" />
                      </span>
                      <Badge tone="neutral">Live view</Badge>
                    </div>
                    <h3 className="mt-6 font-display text-xl text-charcoal">{preview.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/55">{preview.description}</p>
                    <div className="mt-8 flex items-end gap-2">
                      <span className="font-display text-4xl text-burgundy">{preview.value}</span>
                      <span className="pb-1 text-xs text-charcoal/40">{preview.label}</span>
                    </div>
                    <div className="mt-6 flex h-20 items-end gap-1.5 rounded-control bg-ivory/80 p-3">
                      {preview.bars.map((height, barIndex) => (
                        <span
                          key={barIndex}
                          style={{ height: `${height}%` }}
                          className="flex-1 rounded-t-sm bg-champagne/70"
                        />
                      ))}
                    </div>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-shell">
          <SectionIntro
            eyebrow="Feature comparison"
            title="The difference is in the details."
            description="A simple view of how VELORA compares with scattered manual tools and generic software."
            align="center"
          />
          <Reveal className="mt-12">
            <Card className="overflow-hidden">
              <Table columns={comparisonColumns} data={comparisonData} />
            </Card>
          </Reveal>
          <p className="mt-4 text-center text-xs text-charcoal/40">
            Built for salons, not adapted from generic tools.
          </p>
        </div>
      </section>

      <section className="bg-burgundy py-20 text-ivory sm:py-24">
        <div className="container-shell">
          <Reveal className="relative overflow-hidden rounded-panel border border-ivory/15 px-7 py-14 text-center sm:px-14">
            <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full border border-ivory/10" aria-hidden="true" />
            <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-champagne/20" aria-hidden="true" />
            <div className="relative">
              <Sparkles className="mx-auto h-5 w-5 text-champagne-light" />
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-light">
                A better way to run your salon
              </p>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
                Bring every detail together.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ivory/60">
                Explore the workspace with a 14-day free trial, or speak with our team about the
                right plan for your salon.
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
                  Talk to us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
