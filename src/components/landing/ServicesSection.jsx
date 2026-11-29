import { Link } from '@/lib/router'
import { ArrowUpRight } from '@/components/common/Icon'
import { Button } from '@/components/common'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'
import { serviceCategories } from '@/data/landing'

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="container-shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionIntro
            eyebrow="Services"
            title="Made for every kind of beauty ritual."
            description="A visual catalogue that feels as considered as the work your team does every day."
          />
          <Button as={Link} to="/services" variant="outline" className="shrink-0" rightIcon={ArrowUpRight}>
            View all services
          </Button>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {serviceCategories.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.06}>
              <Link to="/book" className="group block overflow-hidden rounded-card border border-charcoal/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[4/5] overflow-hidden bg-rose">
                  <img
                    src={service.image}
                    alt={`${service.title} treatment in a professional salon`}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={1000}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-pill border border-ivory/40 bg-ivory/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy">
                    {service.meta}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-charcoal">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/55">{service.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-burgundy">
                    Explore booking <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
