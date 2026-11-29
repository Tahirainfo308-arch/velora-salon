import { useState } from 'react'
import { Link, useNavigate, useParams } from '@/lib/router'
import { ArrowRight, Check, Clock3 } from '@/components/common/Icon'
import { Badge, Button, Card, EmptyState, PageHeader } from '@/components/common'
import BookingSummary from '@/components/booking/BookingSummary'
import { emptyBookingDraft, salons, services } from '@/data/booking'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { cn } from '@/utils/cn'

export default function SelectServicePage() {
  const { salonId } = useParams()
  const navigate = useNavigate()
  const [draft, setDraft] = useLocalStorage('velora-booking-draft', emptyBookingDraft)
  const [category, setCategory] = useState('All')
  const salon = salons.find((item) => item.id === salonId) || salons.find((item) => item.id === draft.salonId)

  const relevantServices = services.filter((service) => salon?.categories.includes(service.category))
  const visibleServices = category === 'All'
    ? relevantServices
    : relevantServices.filter((service) => service.category === category)
  const categories = ['All', ...new Set(relevantServices.map((service) => service.category))]

  const selectService = (service) => {
    setDraft((current) => ({
      ...current,
      salonId: salon?.id || salonId,
      serviceId: service.id,
      stylistId: '',
      date: '',
      time: '',
      completed: false,
    }))
    navigate(`/book/${salon?.id || salonId}/staff`)
  }

  return (
    <section>
      <PageHeader
        eyebrow="Booking · Step 2"
        title="Select your service"
        description={`Choose a treatment at ${salon?.name || 'your selected salon'}. Durations and prices are shown before you continue.`}
      />

      <div className="mt-9 flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={cn(
              'rounded-pill border px-3 py-2 text-xs font-medium transition-colors',
              category === item
                ? 'border-burgundy bg-burgundy text-ivory'
                : 'border-charcoal/10 bg-white text-charcoal/55 hover:border-champagne',
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-[1.5fr_0.7fr]">
        <div>
          {visibleServices.length ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {visibleServices.map((service) => {
                const selected = draft.serviceId === service.id
                return (
                  <Card key={service.id} className={cn('flex h-full flex-col overflow-hidden', selected && 'ring-1 ring-burgundy')}>
                    <img src={service.image} alt={service.name} loading="lazy" decoding="async" width={800} height={1000} className="h-40 w-full object-cover" />
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-4">
                        <Badge tone="rose">{service.category}</Badge>
                        <span className="font-display text-2xl text-burgundy">{service.price}</span>
                      </div>
                      <h2 className="mt-5 font-display text-xl text-charcoal">{service.name}</h2>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/55">{service.description}</p>
                      <div className="mt-6 flex items-center justify-between gap-4 border-t border-charcoal/10 pt-5">
                        <span className="flex items-center gap-2 text-xs text-charcoal/45">
                          <Clock3 className="h-3.5 w-3.5 text-champagne-dark" />
                          {service.duration}
                        </span>
                        <Button variant={selected ? 'primary' : 'outline'} size="sm" onClick={() => selectService(service)} rightIcon={selected ? Check : ArrowRight}>
                          {selected ? 'Selected' : 'Choose'}
                        </Button>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          ) : (
            <EmptyState title="No services in this category" description="Choose another category to continue." />
          )}
        </div>

        <BookingSummary
          draft={draft}
          action={
            <Button as={Link} to="/book" variant="ghostLight" className="w-full">
              Change salon
            </Button>
          }
        />
      </div>
    </section>
  )
}
