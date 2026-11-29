import { Link } from '@/lib/router'
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Leaf,
  Sparkles,
  Star,
  Users,
} from '@/components/common/Icon'
import { Avatar, Badge, Button, Card } from '@/components/common'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'

const values = [
  {
    icon: Sparkles,
    title: 'Considered by design',
    description: 'Every screen, label and interaction is shaped with the same care as a salon service.',
  },
  {
    icon: HeartHandshake,
    title: 'People before process',
    description: 'The platform supports the people behind the chair, never the other way around.',
  },
  {
    icon: Leaf,
    title: 'Room to grow',
    description: 'A calm foundation that scales from a single studio to a multi-location atelier.',
  },
  {
    icon: Compass,
    title: 'Clear by nature',
    description: 'Information stays legible, decisions stay simple and the day stays beautifully orderly.',
  },
]

const team = [
  {
    name: 'Amelia Hart',
    role: 'Founder & Creative Director',
    initials: 'AH',
    note: 'Twenty years behind the chair, shaping a platform that understands the rhythm of a salon.',
  },
  {
    name: 'Sofia Bennett',
    role: 'Head of Product Design',
    initials: 'SB',
    note: 'Translates complex operations into calm, intuitive experiences for every member of the team.',
  },
  {
    name: 'Noah Williams',
    role: 'Salon Operations Lead',
    initials: 'NW',
    note: 'Keeps the details grounded in real scheduling, service and client realities.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-20">
        <div className="absolute -left-36 -top-32 h-80 w-80 rounded-full border border-rose" aria-hidden="true" />
        <div className="container-shell relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-champagne" />
              About VELORA
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.06] text-charcoal sm:text-6xl">
              Made for the people <span className="text-burgundy">behind the chair.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/60">
              VELORA began with a simple observation: the most beautiful salons run on quiet
              precision, personal attention and a deep respect for craft. We designed a workspace
              that protects all three.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button as={Link} to="/register" variant="warm" size="lg" rightIcon={ArrowRight}>
                Explore VELORA
              </Button>
              <Button as={Link} to="/contact" variant="outline" size="lg">
                Meet the team
              </Button>
            </div>
          </div>
          <Reveal className="relative">
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-champagne/60" aria-hidden="true" />
            <div className="overflow-hidden rounded-panel border border-champagne/30 bg-white p-2 shadow-lift">
              <img
                src="/images/salon-interior.jpg"
                alt="Serene boutique salon interior"
                width={1200}
                height={800}
                className="aspect-[16/11] w-full rounded-[14px] object-cover"
              />
            </div>
            <Card className="absolute -bottom-6 -left-4 p-4 sm:-left-8">
              <div className="flex items-center gap-2 text-champagne-dark">
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star key={index} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-2 font-display text-xl text-charcoal">Loved by 1,200+ salons</p>
              <p className="mt-1 text-[11px] text-charcoal/45">Across the VELORA community</p>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-panel border border-charcoal/10 bg-rose/30">
              <img
                src="/images/hero-beauty-portrait.jpg"
                alt="Stylist perfecting a client's signature look"
                loading="lazy"
                decoding="async"
                width={1000}
                height={1250}
                className="aspect-[5/4] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <Badge tone="burgundy">Our story</Badge>
            <h2 className="mt-5 font-display text-4xl leading-tight text-charcoal sm:text-5xl">
              A quieter kind of software.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-charcoal/60 sm:text-base">
              We watched talented teams lose hours to disconnected calendars, handwritten notes and
              tools that felt nothing like the spaces they worked in. VELORA is our answer: one
              composed place for the business of beauty.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/60 sm:text-base">
              Built alongside salons, VELORA brings calendars, client notes, team schedules and
              payments into one considered workspace, so your team can focus on what it does best.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { value: '1,200+', label: 'salons supported' },
                { value: '1', label: 'connected workspace' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-card border border-charcoal/10 bg-ivory/60 p-5">
                  <p className="font-display text-3xl text-burgundy">{stat.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-charcoal/45">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-shell">
          <SectionIntro
            eyebrow="Mission & vision"
            title="A standard of care, in every detail."
            description="What guides the product, the interface and the experience from first click to final confirmation."
            align="center"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              {
                icon: HeartHandshake,
                label: 'Our mission',
                title: 'Give salons their time back.',
                text: 'Remove the friction from everyday admin so teams can focus on craft, conversation and care.',
              },
              {
                icon: Compass,
                label: 'Our vision',
                title: 'Make beauty business feel effortless.',
                text: 'A future where appointments, clients, people and performance live together in one elegant rhythm.',
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.label} delay={index * 0.06}>
                  <Card className="h-full p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-dark">
                      {item.label}
                    </p>
                    <h3 className="mt-3 font-display text-2xl text-charcoal">{item.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-charcoal/60">{item.text}</p>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <SectionIntro
            eyebrow="Editorial"
            title="Designed around beautiful work."
            description="The visual language borrows from the salon itself: warm light, natural texture and restrained detail."
          />
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/salon-studio.jpg"
                alt="Bright salon studio with refined finishes"
                loading="lazy"
                decoding="async"
                width={1200}
                height={800}
                className="aspect-[4/5] w-full rounded-card border border-charcoal/10 object-cover"
              />
              <img
                src="/images/service-skincare.jpg"
                alt="Skincare treatment prepared in a calm setting"
                loading="lazy"
                decoding="async"
                width={800}
                height={1000}
                className="mt-10 aspect-[4/5] w-full rounded-card border border-charcoal/10 object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-shell">
          <SectionIntro
            eyebrow="Brand values"
            title="What we hold close."
            description="Four principles that shape the way VELORA looks, feels and works."
            align="center"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={index * 0.05}>
                  <Card className="h-full p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-burgundy/10 text-burgundy">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="mt-5 font-display text-lg text-charcoal">{value.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/55">{value.description}</p>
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
            eyebrow="Our team"
            title="The people behind VELORA."
            description="A small team bringing together salon craft, product design and operational insight."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {team.map((member, index) => (
              <Reveal key={member.name} delay={index * 0.06}>
                <Card className="h-full p-7 text-center">
                  <Avatar name={member.name} size="lg" className="mx-auto" />
                  <h3 className="mt-5 font-display text-xl text-charcoal">{member.name}</h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-champagne-dark">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/55">{member.note}</p>
                </Card>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-charcoal/40">
            Our team brings decades of salon and product experience to every detail of VELORA.
          </p>
        </div>
      </section>

      <section className="bg-burgundy py-20 text-ivory sm:py-24">
        <div className="container-shell">
          <Reveal className="relative overflow-hidden rounded-panel border border-ivory/15 px-7 py-14 text-center sm:px-14">
            <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full border border-ivory/10" aria-hidden="true" />
            <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-champagne/20" aria-hidden="true" />
            <div className="relative">
              <Users className="mx-auto h-5 w-5 text-champagne-light" />
              <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">Come see the workspace.</h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ivory/60">
                Explore the screens, flows and details shaped for modern beauty businesses.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Button as={Link} to="/features" variant="warm" size="lg" rightIcon={ArrowRight}>
                  Explore features
                </Button>
                <Button
                  as={Link}
                  to="/contact"
                  variant="ghost"
                  size="lg"
                  className="border border-ivory/20 text-ivory hover:bg-ivory/10 hover:text-ivory"
                >
                  Get in touch
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
