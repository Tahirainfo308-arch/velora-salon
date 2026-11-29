import { useState } from 'react'
import { Link, useNavigate, useParams } from '@/lib/router'
import { ArrowRight, Check, Star } from '@/components/common/Icon'
import { Avatar, Badge, Button, Card, EmptyState, PageHeader } from '@/components/common'
import BookingSummary from '@/components/booking/BookingSummary'
import { emptyBookingDraft, stylists } from '@/data/booking'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { cn } from '@/utils/cn'

export default function SelectStaffPage() {
  const { salonId } = useParams()
  const navigate = useNavigate()
  const [draft, setDraft] = useLocalStorage('velora-booking-draft', emptyBookingDraft)
  const [availableOnly, setAvailableOnly] = useState(true)

  if (!draft.serviceId) {
    return (
      <section>
        <PageHeader eyebrow="Booking · Step 3" title="Choose your specialist" />
        <EmptyState
          title="Select a service first"
          description="Your specialist options depend on the treatment you choose."
          action={<Button as={Link} to={`/book/${salonId}/services`}>Back to services</Button>}
          className="mt-10"
        />
      </section>
    )
  }

  const visibleStaff = availableOnly ? stylists.filter((stylist) => stylist.available) : stylists

  const selectStaff = (stylist) => {
    setDraft((current) => ({
      ...current,
      salonId: current.salonId || salonId,
      stylistId: stylist.id,
      date: '',
      time: '',
      completed: false,
    }))
    navigate(`/book/${salonId}/date-time`)
  }

  return (
    <section>
      <PageHeader
        eyebrow="Booking · Step 3"
        title="Choose your specialist"
        description="Select the person you would like to see. Availability is shown before you continue."
        actions={
          <Button variant="outline" size="sm" aria-pressed={availableOnly} onClick={() => setAvailableOnly((value) => !value)}>
            {availableOnly ? 'Show all staff' : 'Available only'}
          </Button>
        }
      />

      <div className="mt-9 grid gap-6 lg:grid-cols-[1.5fr_0.7fr]">
        <div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visibleStaff.map((stylist) => {
              const selected = draft.stylistId === stylist.id
              return (
                <Card key={stylist.id} className={cn('flex h-full flex-col p-6', selected && 'ring-1 ring-burgundy')}>
                  <div className="flex items-start justify-between gap-3">
                    <Avatar name={stylist.name} src={stylist.portrait} size="lg" status={stylist.available ? 'online' : undefined} />
                    <Badge tone={stylist.available ? 'success' : 'neutral'} dot>
                      {stylist.available ? 'Available' : 'Unavailable'}
                    </Badge>
                  </div>
                  <h2 className="mt-5 font-display text-xl text-charcoal">{stylist.name}</h2>
                  <p className="mt-1 text-xs text-charcoal/45">{stylist.role}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {stylist.specialties.map((specialty) => (
                      <Badge key={specialty} tone="rose">{specialty}</Badge>
                    ))}
                  </div>
                  <p className="mt-5 flex items-center gap-1.5 text-xs text-champagne-dark">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {stylist.rating} guest rating
                  </p>
                  <Button
                    variant={selected ? 'primary' : 'outline'}
                    className="mt-6 w-full"
                    rightIcon={selected ? Check : ArrowRight}
                    disabled={!stylist.available}
                    onClick={() => selectStaff(stylist)}
                  >
                    {selected ? 'Selected' : stylist.available ? 'Select specialist' : 'Not available'}
                  </Button>
                </Card>
              )
            })}
          </div>
        </div>

        <BookingSummary
          draft={draft}
          action={
            <Button as={Link} to={`/book/${salonId}/services`} variant="ghostLight" className="w-full">
              Back to services
            </Button>
          }
        />
      </div>
    </section>
  )
}
