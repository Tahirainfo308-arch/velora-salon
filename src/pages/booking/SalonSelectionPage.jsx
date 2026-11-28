import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Star } from 'lucide-react'
import { Badge, Button, Card, PageHeader } from '@/components/common'
import { salons } from '@/data/booking'

export default function SalonSelectionPage() {
  return (
    <section>
      <PageHeader
        eyebrow="Booking · Step 1"
        title="Choose your salon"
        description="Select the VELORA house that suits your day. Each location has its own rhythm and specialties."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {salons.map((salon) => (
          <Card key={salon.id} className="flex h-full flex-col p-6">
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-burgundy font-display text-sm text-ivory">
                {salon.initials}
              </span>
              <Badge tone="gold">
                <Star className="h-3 w-3 fill-current" />
                {salon.rating}
              </Badge>
            </div>
            <h2 className="mt-6 font-display text-2xl text-charcoal">{salon.name}</h2>
            <p className="mt-2 flex items-center gap-2 text-xs text-charcoal/45">
              <MapPin className="h-3.5 w-3.5 text-champagne-dark" />
              {salon.area}
            </p>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/55">{salon.note}</p>
            <p className="mt-5 text-xs text-charcoal/40">{salon.reviews}</p>
            <Button
              as={Link}
              to={`/book/${salon.id}/services`}
              variant="outline"
              className="mt-6 w-full"
              rightIcon={ArrowRight}
            >
              Select salon
            </Button>
          </Card>
        ))}
      </div>
    </section>
  )
}
