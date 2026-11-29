import { useMemo, useState } from 'react'
import { useNavigate } from '@/lib/router'
import { ArrowRight, MapPin, Search, Star } from '@/components/common/Icon'
import { Badge, Button, Card, EmptyState, Input, PageHeader } from '@/components/common'
import { emptyBookingDraft, salons } from '@/data/booking'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { cn } from '@/utils/cn'

export default function SalonSelectionPage() {
  const navigate = useNavigate()
  const [, setDraft] = useLocalStorage('velora-booking-draft', emptyBookingDraft)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const categories = useMemo(() => ['All', ...new Set(salons.flatMap((salon) => salon.categories))], [])

  const results = salons.filter((salon) => {
    const matchesCategory = category === 'All' || salon.categories.includes(category)
    const haystack = `${salon.name} ${salon.area} ${salon.note} ${salon.categories.join(' ')}`.toLowerCase()
    return matchesCategory && haystack.includes(query.trim().toLowerCase())
  })

  const selectSalon = (salon) => {
    setDraft({ ...emptyBookingDraft, salonId: salon.id })
    navigate(`/book/${salon.id}/services`)
  }

  return (
    <section>
      <PageHeader
        eyebrow="Booking · Step 1"
        title="Choose your salon"
        description="Select the VELORA house that suits your day. Each location has its own rhythm and specialties."
      />

      <div className="mt-9 grid gap-4 rounded-card border border-charcoal/10 bg-white p-5 sm:grid-cols-[1fr_auto] sm:items-end">
        <Input
          label="Search salons"
          placeholder="Search by name, city or specialty"
          leftIcon={Search}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="flex flex-wrap gap-2">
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
                  : 'border-charcoal/10 bg-ivory text-charcoal/55 hover:border-champagne',
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {results.length ? (
        <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((salon) => (
            <Card key={salon.id} className="flex h-full flex-col overflow-hidden">
              <img src={salon.image} alt={salon.name} loading="lazy" decoding="async" width={1200} height={800} className="h-48 w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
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
                <div className="mt-4 flex flex-wrap gap-2">
                  {salon.categories.map((item) => (
                    <Badge key={item} tone="rose">{item}</Badge>
                  ))}
                </div>
                <p className="mt-4 text-xs text-charcoal/40">{salon.reviews}</p>
                <Button
                  variant="outline"
                  className="mt-6 w-full"
                  rightIcon={ArrowRight}
                  onClick={() => selectSalon(salon)}
                >
                  Select salon
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Search}
          title="No salons found"
          description="Try another location or clear the category filter."
          className="mt-7"
        />
      )}
    </section>
  )
}
