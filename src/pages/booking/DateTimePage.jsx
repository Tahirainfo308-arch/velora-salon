import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CalendarDays, Check, Clock3 } from 'lucide-react'
import { Badge, Button, Card, PageHeader } from '@/components/common'
import { timeSlots } from '@/data/booking'
import { cn } from '@/utils/cn'

const dates = [
  { day: 'Mon', date: '12', month: 'Oct' },
  { day: 'Tue', date: '13', month: 'Oct' },
  { day: 'Wed', date: '14', month: 'Oct' },
  { day: 'Thu', date: '15', month: 'Oct' },
  { day: 'Fri', date: '16', month: 'Oct' },
]

export default function DateTimePage() {
  const { salonId } = useParams()
  const [selectedDate, setSelectedDate] = useState(1)
  const [selectedTime, setSelectedTime] = useState('11:00 AM')

  return (
    <section>
      <PageHeader
        eyebrow="Booking · Step 4"
        title="Find your moment"
        description="Choose a date and time that works for you. Available slots are shown in your local time."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_0.7fr]">
        <div className="space-y-6">
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                <CalendarDays className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-xl text-charcoal">Select a date</h2>
                <p className="text-xs text-charcoal/45">October 2026</p>
              </div>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {dates.map((date, index) => {
                const active = selectedDate === index
                return (
                  <button
                    key={date.date}
                    type="button"
                    onClick={() => setSelectedDate(index)}
                    className={cn(
                      'rounded-control border px-3 py-4 text-center transition-all',
                      active
                        ? 'border-burgundy bg-burgundy text-ivory shadow-soft'
                        : 'border-charcoal/10 bg-white text-charcoal/60 hover:border-champagne',
                    )}
                  >
                    <span className="block text-[10px] uppercase tracking-[0.14em] opacity-60">
                      {date.day}
                    </span>
                    <span className="mt-2 block font-display text-2xl">{date.date}</span>
                    <span className="mt-1 block text-[10px] opacity-60">{date.month}</span>
                  </button>
                )
              })}
            </div>
          </Card>

          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                <Clock3 className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-xl text-charcoal">Available times</h2>
                <p className="text-xs text-charcoal/45">Six slots remaining</p>
              </div>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {timeSlots.map((time) => {
                const active = selectedTime === time
                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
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

        <Card className="h-fit bg-burgundy p-7 text-ivory">
          <Badge tone="gold" className="border-champagne/30 bg-champagne/10 text-champagne-light">
            Your selection
          </Badge>
          <h2 className="mt-6 font-display text-2xl">Almost there</h2>
          <div className="mt-7 space-y-5 text-sm">
            <div className="flex items-center justify-between gap-4 border-b border-ivory/10 pb-4">
              <span className="text-ivory/50">Date</span>
              <span className="font-medium">
                {dates[selectedDate].day}, {dates[selectedDate].month} {dates[selectedDate].date}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-ivory/10 pb-4">
              <span className="text-ivory/50">Time</span>
              <span className="font-medium">{selectedTime}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-ivory/50">Status</span>
              <span className="inline-flex items-center gap-1.5 text-champagne-light">
                <Check className="h-3.5 w-3.5" /> Available
              </span>
            </div>
          </div>
          <Button
            as={Link}
            to={`/book/${salonId}/confirm`}
            variant="gold"
            className="mt-9 w-full"
            rightIcon={ArrowRight}
          >
            Continue
          </Button>
        </Card>
      </div>
    </section>
  )
}
