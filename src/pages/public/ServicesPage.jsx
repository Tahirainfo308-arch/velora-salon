import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Clock3, Sparkles } from 'lucide-react'
import { Badge, Button, Card } from '@/components/common'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'
import { serviceCategories } from '@/data/landing'
import { services } from '@/data/booking'

const detailServices = [
  ...services,
  {
    id: 'calm-spa-ritual',
    name: 'Calm Spa Ritual',
    category: 'Spa',
    duration: '90 min',
    price: '$180',
    description: 'A restorative sequence of massage, warmth and stillness.',
  },
  {
    id: 'colour-refresh',
    name: 'Colour Refresh',
    category: 'Hair',
    duration: '90 min',
    price: '$165',
    description: 'Tonal refinement with a glossy, dimensional finish.',
  },
  {
    id: 'express-facial',
    name: 'Express Glow Facial',
    category: 'Skincare',
    duration: '45 min',
    price: '$95',
    description: 'A focused treatment for radiance before an occasion.',
  },
  {
    id: 'nail-art-studio',
    name: 'Nail Art Studio',
    category: 'Nails',
    duration: '75 min',
    price: '$85',
    description: 'Hand-painted detail, texture and long-wear finishing.',
  },
]

const categoryTone = {
  Hair: 'burgundy',
  Skin: 'gold',
  Nails: 'rose',
  Bridal: 'gold',
  Spa: 'success',
  Skincare: 'gold',
}

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-20">
        <div className="absolute -left-36 top-16 h-80 w-80 rounded-full border border-rose" aria-hidden="true" />
        <div className="container-shell relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-champagne" />
              Services
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.06] text-charcoal sm:text-6xl">
              Rituals, <span className="text-burgundy">thoughtfully composed.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/60">
              From the first consultation to the finishing touch, every service in the VELORA
              catalogue is designed to feel considered, clear and effortless to book.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button as={Link} to="/book" size="lg" rightIcon={ArrowRight}>
                Book a service
              </Button>
              <Button as={Link} to="/contact" variant="outline" size="lg">
                Ask our team
              </Button>
            </div>
          </div>
          <Reveal className="relative">
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-champagne/60" aria-hidden="true" />
            <div className="overflow-hidden rounded-panel border border-champagne/30 bg-white p-2 shadow-lift">
              <img
                src="/images/service-hair-styling.jpg"
                alt="Editorial hair styling service in progress"
                className="aspect-[16/11] w-full rounded-[14px] object-cover"
              />
            </div>
            <Card className="absolute -bottom-6 -left-4 flex items-center gap-3 p-4 sm:-left-8">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/40">
                  Most booked
                </p>
                <p className="mt-1 text-sm font-medium text-charcoal">Signature Cut & Style</p>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-shell">
          <SectionIntro
            eyebrow="Categories"
            title="A complete beauty offering."
            description="Four editorial categories with room for every specialist, treatment and ritual your salon offers."
            align="center"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {serviceCategories.map((category, index) => (
              <Reveal key={category.title} delay={index * 0.06}>
                <Link
                  to="/book"
                  className="group block overflow-hidden rounded-card border border-charcoal/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-rose">
                    <img
                      src={category.image}
                      alt={`${category.title} treatment in a professional salon`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-pill border border-ivory/40 bg-ivory/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy">
                      {category.meta}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-charcoal">{category.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/55">{category.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-burgundy">
                      Explore booking
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-shell">
          <SectionIntro
            eyebrow="Service catalogue"
            title="Every treatment, beautifully clear."
            description="Descriptions, timing and pricing are presented with the same care as the service itself."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {detailServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <Card className="flex h-full flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <Badge tone={categoryTone[service.category] || 'neutral'}>{service.category}</Badge>
                    <span className="font-display text-xl text-burgundy">{service.price}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl text-charcoal">{service.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/55">{service.description}</p>
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-charcoal/10 pt-4">
                    <span className="inline-flex items-center gap-2 text-xs text-charcoal/45">
                      <Clock3 className="h-3.5 w-3.5 text-champagne-dark" />
                      {service.duration}
                    </span>
                    <Link
                      to="/book"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy hover:text-burgundy-dark"
                    >
                      Book now <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-burgundy py-20 text-ivory sm:py-24">
        <div className="container-shell">
          <Reveal className="relative overflow-hidden rounded-panel border border-ivory/15 px-7 py-14 text-center sm:px-14">
            <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full border border-ivory/10" aria-hidden="true" />
            <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-champagne/20" aria-hidden="true" />
            <div className="relative">
              <Sparkles className="mx-auto h-5 w-5 text-champagne-light" />
              <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">Ready for your next appointment?</h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ivory/60">
                Choose a salon, service, specialist and time in a booking journey designed to feel as
                polished as the experience itself.
              </p>
              <Button as={Link} to="/book" variant="gold" size="lg" className="mt-9" rightIcon={ArrowRight}>
                Browse availability
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
