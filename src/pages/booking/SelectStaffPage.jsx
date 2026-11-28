import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import { Avatar, Badge, Button, Card, PageHeader } from '@/components/common'
import { stylists } from '@/data/booking'

export default function SelectStaffPage() {
  const { salonId } = useParams()

  return (
    <section>
      <PageHeader
        eyebrow="Booking · Step 3"
        title="Choose your specialist"
        description="Select the person you would like to see, or let us match you with the right expert."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {stylists.map((stylist) => (
          <Card key={stylist.id} className="flex h-full flex-col items-start p-6">
            <Avatar name={stylist.name} size="lg" status="online" />
            <h2 className="mt-5 font-display text-xl text-charcoal">{stylist.name}</h2>
            <p className="mt-1 text-xs text-charcoal/45">{stylist.role}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {stylist.specialties.map((specialty) => (
                <Badge key={specialty} tone="rose">
                  {specialty}
                </Badge>
              ))}
            </div>
            <p className="mt-5 flex items-center gap-1.5 text-xs text-champagne-dark">
              <Star className="h-3.5 w-3.5 fill-current" />
              {stylist.rating} guest rating
            </p>
            <Button
              as={Link}
              to={`/book/${salonId}/date-time`}
              variant="outline"
              className="mt-6 w-full"
              rightIcon={ArrowRight}
            >
              Select specialist
            </Button>
          </Card>
        ))}
      </div>
    </section>
  )
}
