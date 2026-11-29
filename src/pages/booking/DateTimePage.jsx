import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from '@/lib/router'
import { ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3 } from '@/components/common/Icon'
import { Badge, Button, Card, EmptyState, PageHeader } from '@/components/common'
import BookingSummary from '@/components/booking/BookingSummary'
import { emptyBookingDraft, staffAvailability, stylists, timeSlots } from '@/data/booking'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { formatDate } from '@/utils/formatters'
import { cn } from '@/utils/cn'

const toISODate = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

export default function DateTimePage() {
  const { salonId } = useParams()
  const navigate = useNavigate()
  const [draft, setDraft] = useLocalStorage('velora-booking-draft', emptyBookingDraft)
  const days = useMemo(() => {
    const today = new Date()
    today.setHours(12, 0, 0, 0)
    return Array.from({ length: 21 }, (_, index) => {
      const date = new Date(today)
      date.setDate(today.getDate() + index)
      return {
        iso: toISODate(date),
        weekday: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date),
        day: date.getDate(),
        month: new Intl.DateTimeFormat('en-US', { month: 'short' }).format(date),
      }
    })
  }, [])

  const [weekStart, setWeekStart] = useState(0)
  const [selectedDate, setSelectedDate] = useState(draft.date || days[0].iso)
  const [selectedTime, setSelectedTime] = useState(draft.time || timeSlots[0])

  if (!draft.stylistId) {
    return (
      <section>
        <PageHeader eyebrow="Booking · Step 4" title="Find your moment" />
        <EmptyState
          title="Select a specialist first"
          description="Time slots are based on the specialist you choose."
          action={<Button as={Link} to={`/book/${salonId}/staff`}>Back to staff</Button>}
          className="mt-10"
        />
      </section>
    )
  }

  const stylist = stylists.find((item) => item.id === draft.stylistId)
  const availableSlots = staffAvailability[draft.stylistId] || timeSlots
  const chosenTime = availableSlots.includes(selectedTime) ? selectedTime : availableSlots[0]
  const visibleDays = days.slice(weekStart, weekStart + 7)

  const continueToDetails = () => {
    setDraft((current) => ({ ...current, date: selectedDate, time: chosenTime, completed: false }))
    navigate(`/book/${salonId}/details`)
  }

  return (
    <section>
      <PageHeader
        eyebrow="Booking · Step 4"
        title="Find your moment"
        description="Choose a date and time that works for you. Available slots are based on your selected specialist."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_0.7fr]">
        <div className="space-y-6">
          <Card className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                  <CalendarDays className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-xl text-charcoal">Select a date</h2>
                  <p className="text-xs text-charcoal/45">
                    {formatDate(visibleDays[0].iso, { month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" aria-label="Previous dates" disabled={weekStart === 0} onClick={() => setWeekStart((value) => Math.max(0, value - 7))} leftIcon={ChevronLeft} />
                <Button variant="outline" size="icon" aria-label="Next dates" disabled={weekStart + 7 >= days.length} onClick={() => setWeekStart((value) => Math.min(days.length - 7, value + 7))} rightIcon={ChevronRight} />
              </div>
            </div>
            <div className="mt-7 grid grid-cols-4 gap-2 sm:grid-cols-7">
              {visibleDays.map((date) => {
                const active = selectedDate === date.iso
                return (
                  <button
                    key={date.iso}
                    type="button"
                    onClick={() => setSelectedDate(date.iso)}
                    aria-pressed={active}
                    aria-label={`${date.weekday}, ${date.month} ${date.day}`}
                    className={cn(
                      'rounded-control border px-2 py-3 text-center transition-all',
                      active
                        ? 'border-burgundy bg-burgundy text-ivory shadow-soft'
                        : 'border-charcoal/10 bg-white text-charcoal/60 hover:border-champagne',
                    )}
                  >
                    <span className="block text-[11px] uppercase tracking-[0.12em] opacity-75">{date.weekday}</span>
                    <span className="mt-2 block font-display text-2xl">{date.day}</span>
                    <span className="mt-1 block text-[11px] opacity-75">{date.month}</span>
                  </button>
                )
              })}
            </div>
          </Card>

          <Card className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                  <Clock3 className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-xl text-charcoal">Available times</h2>
                  <p className="text-xs text-charcoal/45">{availableSlots.length} slots with {stylist?.name}</p>
                </div>
              </div>
              <Badge tone="success" dot>Available</Badge>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {availableSlots.map((time) => {
                const active = chosenTime === time
                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    aria-pressed={active}
                    className={cn(
                      'rounded-control border px-4 py-3 text-sm transition-all',
                      active
                        ? 'border-champagne bg-champagne/15 font-medium text-burgundy'
                        : 'border-charcoal/10 bg-white text-charcoal/60 hover:border-champagne',
                    )}
                  >
                    {time}
                  </button>
                )
              })}
            </div>
          </Card>
        </div>

        <BookingSummary
          draft={{ ...draft, date: selectedDate, time: chosenTime }}
          title="Date & time"
          action={
            <div className="space-y-3">
              <Button variant="ghostLight" className="w-full" as={Link} to={`/book/${salonId}/staff`}>
                Back to staff
              </Button>
              <Button variant="gold" className="w-full" rightIcon={ArrowRight} onClick={continueToDetails}>
                Continue
              </Button>
            </div>
          }
        />
      </div>
    </section>
  )
}
