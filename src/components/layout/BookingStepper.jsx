import { Link, useLocation } from '@/lib/router'
import { Check } from '@/components/common/Icon'
import { bookingSteps, emptyBookingDraft } from '@/data/booking'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { cn } from '@/utils/cn'

export default function BookingStepper({ compact = false }) {
  const { pathname } = useLocation()
  const segments = pathname.split('/').filter(Boolean)
  const [draft] = useLocalStorage('velora-booking-draft', emptyBookingDraft)
  const salonId = draft.salonId || segments[1] || 'velora-maison'

  let activeStep = 0
  if (pathname.includes('/confirm')) activeStep = 5
  else if (pathname.includes('/details')) activeStep = 4
  else if (pathname.includes('/date-time')) activeStep = 3
  else if (pathname.includes('/staff')) activeStep = 2
  else if (pathname.includes('/services')) activeStep = 1

  const isAvailable = (index) => {
    if (index === 0) return true
    if (index === 1) return Boolean(draft.salonId)
    if (index === 2) return Boolean(draft.serviceId)
    if (index === 3) return Boolean(draft.stylistId)
    if (index === 4) return Boolean(draft.date && draft.time)
    return Boolean(draft.reference && draft.completed)
  }

  const paths = bookingSteps.map((step, index) =>
    index === 0 ? '/book' : `/book/${draft.salonId || salonId}/${step.path}`,
  )

  return (
    <nav aria-label="Booking progress">
      <ol className={cn('flex items-center gap-1.5 sm:gap-2', compact && 'overflow-x-auto')}>
        {bookingSteps.map((step, index) => {
          const complete = index < activeStep
          const active = index === activeStep
          const available = isAvailable(index)

          const className = cn(
            'flex items-center gap-2 rounded-pill border px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-3 sm:text-xs',
            active
              ? 'border-burgundy bg-burgundy text-ivory'
              : complete
                ? 'border-champagne/40 bg-champagne/10 text-burgundy'
                : 'border-charcoal/10 bg-white text-charcoal/45',
            !available && 'opacity-45',
          )

          const content = (
            <>
              <span
                className={cn(
                  'flex h-5 w-5 items-center justify-center rounded-full text-[10px]',
                  active ? 'bg-ivory/15' : complete ? 'bg-burgundy text-ivory' : 'bg-charcoal/5',
                )}
              >
                {complete ? <Check className="h-3 w-3" /> : index + 1}
              </span>
              <span className={cn(compact && 'hidden sm:inline')}>{step.label}</span>
            </>
          )

          return (
            <li key={step.label} className="shrink-0">
              {available ? (
                <Link
                  to={paths[index]}
                  aria-current={active ? 'step' : undefined}
                  aria-label={`Step ${index + 1}: ${step.label}${complete ? ', completed' : ''}`}
                  className={cn(className, 'hover:border-champagne hover:text-burgundy')}
                >
                  {content}
                </Link>
              ) : (
                <span className={className} aria-label={`Step ${index + 1}: ${step.label}, locked`}>
                  {content}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
