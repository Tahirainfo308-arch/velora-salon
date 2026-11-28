import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock3 } from 'lucide-react'
import { Badge, Button, Card, PageHeader } from '@/components/common'
import { services } from '@/data/booking'

export default function ServicesPage() {
  return (
    <section className="container-shell py-16 sm:py-20">
      <PageHeader
        eyebrow="Services"
        title="Rituals, thoughtfully composed"
        description="A preview of the service catalogue your clients will browse during the booking journey."
        actions={
          <Button as={Link} to="/book" rightIcon={ArrowUpRight}>
            Browse availability
          </Button>
        }
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service) => (
          <Card key={service.id} className="flex h-full flex-col p-6">
            <div className="flex items-start justify-between gap-4">
              <Badge tone="rose">{service.category}</Badge>
              <span className="font-display text-xl text-burgundy">{service.price}</span>
            </div>
            <h2 className="mt-6 font-display text-xl text-charcoal">{service.name}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/55">{service.description}</p>
            <div className="mt-6 flex items-center gap-2 border-t border-charcoal/10 pt-4 text-xs text-charcoal/45">
              <Clock3 className="h-3.5 w-3.5 text-champagne-dark" />
              {service.duration}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
