import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  Check,
  ClipboardList,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { Badge, Button, Card, EmptyState, PageHeader } from '@/components/common'
import { emptyBookingDraft, salons, services, stylists } from '@/data/booking'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { formatCurrency, formatDate } from '@/utils/formatters'

export default function BookingConfirmationPage() {
  const { salonId } = useParams()
  const [draft, setDraft] = useLocalStorage('velora-booking-draft', emptyBookingDraft)
  const [bookings] = useLocalStorage('velora-bookings', [])
  const salon = salons.find((item) => item.id === (draft.salonId || salonId))
  const service = services.find((item) => item.id === draft.serviceId)
  const stylist = stylists.find((item) => item.id === draft.stylistId)
  const isConfirmed = bookings.some((booking) => booking.reference === draft.reference)

  if (!draft.reference || !draft.completed || !isConfirmed) {
    return (
      <section className="mx-auto max-w-3xl">
        <PageHeader eyebrow="Booking · Complete" title="No active confirmation" />
        <EmptyState
          title="Nothing to confirm yet"
          description="Complete the booking steps to generate a local reservation reference."
          action={<Button as={Link} to="/book">Start booking</Button>}
          className="mt-10"
        />
      </section>
    )
  }

  const details = [
    { icon: MapPin, label: 'Salon', value: salon?.name },
    { icon: Sparkles, label: 'Service', value: service?.name },
    { icon: UserRound, label: 'Specialist', value: stylist?.name },
    {
      icon: CalendarDays,
      label: 'Date',
      value: formatDate(draft.date, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }),
    },
    { icon: Clock3, label: 'Time', value: draft.time },
    { icon: UserRound, label: 'Guest', value: draft.customer?.name },
    { icon: Mail, label: 'Email', value: draft.customer?.email },
    { icon: Phone, label: 'Phone', value: draft.customer?.phone },
  ]

  return (
    <section className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow="Booking · Step 6"
        title="Your appointment is reserved"
        description="This confirmation screen completes the frontend booking journey. No payment or backend action has been made."
      />

      <Card className="mt-10 overflow-hidden">
        <div className="flex flex-col items-center border-b border-charcoal/10 bg-rose/30 px-8 py-12 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-burgundy text-ivory">
            <Check className="h-7 w-7" />
          </span>
          <h2 className="mt-6 font-display text-3xl text-charcoal">Thank you, {draft.customer?.name?.split(' ')[0]}</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/55">
            We have composed a summary of your visit. In the next phase, this is where confirmation
            emails and calendar invites would be connected.
          </p>
          <Badge tone="burgundy" className="mt-6">Reservation reference · {draft.reference}</Badge>
        </div>

        <div className="px-8 py-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 border-b border-charcoal/5 pb-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-champagne-dark">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal/35">{label}</p>
                  <p className="mt-1 text-sm font-medium text-charcoal">{value || '—'}</p>
                </div>
              </div>
            ))}
          </div>

          {draft.customer?.requests && (
            <div className="mt-6 flex items-start gap-3 rounded-control bg-ivory p-4">
              <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal/35">Special requests</p>
                <p className="mt-1 text-sm leading-relaxed text-charcoal/60">{draft.customer.requests}</p>
              </div>
            </div>
          )}

          <div className="mt-7 flex items-center justify-between border-t border-charcoal/10 pt-5">
            <span className="text-xs uppercase tracking-[0.14em] text-charcoal/40">Total</span>
            <span className="font-display text-3xl text-burgundy">
              {service ? formatCurrency(service.priceValue) : '—'}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button as={Link} to="/" rightIcon={ArrowRight}>Return home</Button>
            <Button as={Link} to="/book" variant="outline" onClick={() => setDraft(emptyBookingDraft)}>
              Book another visit
            </Button>
          </div>
        </div>
      </Card>
    </section>
  )
}
