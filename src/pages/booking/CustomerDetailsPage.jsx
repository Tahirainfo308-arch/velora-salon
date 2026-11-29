import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Mail, MessageSquare, Phone, UserRound } from 'lucide-react'
import { Button, Card, EmptyState, Input, PageHeader } from '@/components/common'
import BookingSummary from '@/components/booking/BookingSummary'
import { createBookingReference, emptyBookingDraft } from '@/data/booking'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { customerDetailsSchema } from '@/lib/validation'

export default function CustomerDetailsPage() {
  const { salonId } = useParams()
  const navigate = useNavigate()
  const [draft, setDraft] = useLocalStorage('velora-booking-draft', emptyBookingDraft)
  const [, setBookings] = useLocalStorage('velora-bookings', [])

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(customerDetailsSchema),
    mode: 'onBlur',
    defaultValues: draft.customer,
  })

  if (!draft.date || !draft.time) {
    return (
      <section>
        <PageHeader eyebrow="Booking · Step 5" title="Your details" />
        <EmptyState
          title="Choose a date and time first"
          description="Your visit details are needed before we can confirm the reservation."
          action={<Button as={Link} to={`/book/${salonId}/date-time`}>Back to date & time</Button>}
          className="mt-10"
        />
      </section>
    )
  }

  const onSubmit = (values) => {
    const booking = {
      ...draft,
      customer: values,
      reference: createBookingReference(),
      completed: true,
      createdAt: new Date().toISOString(),
    }
    setDraft(booking)
    setBookings((current) => [booking, ...current].slice(0, 10))
    navigate(`/book/${salonId}/confirm`)
  }

  return (
    <section>
      <PageHeader
        eyebrow="Booking · Step 5"
        title="Your details"
        description="Tell us how to reach you before your visit. Your details stay private and secure."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_0.7fr]">
        <Card className="p-6 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <Input
              label="Full name"
              placeholder="Avery Stone"
              autoComplete="name"
              leftIcon={UserRound}
              error={errors.name?.message}
              {...register('name')}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label="Email"
                type="email"
                placeholder="avery@example.com"
                autoComplete="email"
                leftIcon={Mail}
                error={errors.email?.message}
                {...register('email')}
              />
              <Input
                label="Phone"
                type="tel"
                placeholder="+1 310 555 0142"
                autoComplete="tel"
                leftIcon={Phone}
                error={errors.phone?.message}
                {...register('phone')}
              />
            </div>
            <div>
              <label htmlFor="booking-requests" className="field-label flex items-center gap-2">
                <MessageSquare className="h-3.5 w-3.5 text-charcoal/40" />
                Special requests
              </label>
              <textarea
                id="booking-requests"
                rows="4"
                placeholder="Tell us about anything we should prepare for your visit"
                className="field-control resize-none py-3"
                aria-invalid={Boolean(errors.requests)}
                {...register('requests')}
              />
              {errors.requests?.message ? (
                <p className="mt-1.5 text-xs text-red-600">{errors.requests.message}</p>
              ) : (
                <p className="mt-1.5 text-xs text-charcoal/45">Optional · up to 500 characters</p>
              )}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button type="submit" rightIcon={ArrowRight}>Confirm details</Button>
              <Button as={Link} to={`/book/${salonId}/date-time`} variant="outline">
                Back
              </Button>
            </div>
          </form>
        </Card>

        <BookingSummary draft={draft} title="Review your visit" />
      </div>
    </section>
  )
}
