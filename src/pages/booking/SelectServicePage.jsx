import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Clock3 } from 'lucide-react'
import { Badge, Button, Card, PageHeader } from '@/components/common'
import { salons, services } from '@/data/booking'

export default function SelectServicePage() {
  const { salonId } = useParams()
  const salon = salons.find((item) => item.id === salonId)

  return (
    <section>
      <PageHeader
        eyebrow="Booking · Step 2"
        title="Select your service"
        description={`Choose a treatment at ${salon?.name || 'your selected salon'}. Durations and prices are shown before you continue.`}
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <Card key={service.id} className="flex h-full flex-col p-6">
            <div className="flex items-start justify-between gap-4">
              <Badge tone="rose">{service.category}</Badge>
              <span className="font-display text-2xl text-burgundy">{service.price}</span>
            </div>
            <h2 className="mt-6 font-display text-2xl text-charcoal">{service.name}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/55">{service.description}</p>
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-charcoal/10 pt-5">
              <span className="flex items-center gap-2 text-xs text-charcoal/45">
                <Clock3 className="h-3.5 w-3.5 text-champagne-dark" />
                {service.duration}
              </span>
              <Button
                as={Link}
                to={`/book/${salonId}/staff`}
                variant="outline"
                size="sm"
                rightIcon={ArrowRight}
              >
                Choose staff
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
