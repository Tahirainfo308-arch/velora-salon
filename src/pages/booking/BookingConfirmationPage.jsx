import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CalendarDays, Check, Clock3, MapPin, Sparkles, UserRound } from 'lucide-react'
import { Badge, Button, Card, PageHeader } from '@/components/common'
import { salons, services, stylists } from '@/data/booking'

export default function BookingConfirmationPage() {
  const { salonId } = useParams()
  const salon = salons.find((item) => item.id === salonId) || salons[0]
  const service = services[0]
  const stylist = stylists[0]

  const details = [
    { icon: MapPin, label: 'Salon', value: salon.name },
    { icon: Sparkles, label: 'Service', value: service.name },
    { icon: UserRound, label: 'Specialist', value: stylist.name },
    { icon: CalendarDays, label: 'Date', value: 'Tue, Oct 13, 2026' },
    { icon: Clock3, label: 'Time', value: '11:00 AM' },
  ]

  return (
    <section className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow="Booking · Complete"
        title="Your appointment is reserved"
        description="This confirmation screen completes the frontend booking journey. No payment or backend action has been made."
      />

      <Card className="mt-10 overflow-hidden">
        <div className="flex flex-col items-center border-b border-charcoal/10 px-8 py-12 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose/60 text-burgundy">
            <Check className="h-7 w-7" />
          </span>
          <h2 className="mt-6 font-display text-3xl text-charcoal">Thank you</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/55">
            We have composed a summary of your visit. In the next phase, this is where confirmation
            emails and calendar invites would be connected.
          </p>
          <Badge tone="success" dot className="mt-6">
            Reservation reference · VL-1042
          </Badge>
        </div>

        <div className="px-8 py-7">
          <div className="space-y-4">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4 border-b border-charcoal/5 pb-4 last:border-b-0 last:pb-0">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-champagne-dark">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal/35">{label}</p>
                  <p className="mt-1 text-sm font-medium text-charcoal">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button as={Link} to="/" rightIcon={ArrowRight}>
              Return home
            </Button>
            <Button as={Link} to="/book" variant="outline">
              Book another visit
            </Button>
          </div>
        </div>
      </Card>
    </section>
  )
}
