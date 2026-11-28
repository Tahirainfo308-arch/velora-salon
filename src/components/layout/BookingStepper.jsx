import { Link, useLocation } from 'react-router-dom'
import { Check } from 'lucide-react'
import { bookingSteps } from '@/data/booking'
import { cn } from '@/utils/cn'

export default function BookingStepper({ compact = false }) {
  const { pathname } = useLocation()
  const segments = pathname.split('/').filter(Boolean)
  const salonId = segments[1] || 'velora-maison'

  let activeStep = 0
  if (pathname.includes('/confirm')) activeStep = 4
  else if (pathname.includes('/date-time')) activeStep = 3
  else if (pathname.includes('/staff')) activeStep = 2
  else if (pathname.includes('/services')) activeStep = 1

  const paths = bookingSteps.map((step, index) =>
    index === 0 ? '/book' : `/book/${salonId}/${step.path}`,
  )

  return (
    <ol className={cn('flex items-center gap-1.5 sm:gap-2', compact && 'overflow-x-auto')}>
      {bookingSteps.map((step, index) => {
        const complete = index < activeStep
        const active = index === activeStep

        return (
          <li key={step.label} className="shrink-0">
            <Link
              to={paths[index]}
              className={cn(
                'flex items-center gap-2 rounded-pill border px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-3 sm:text-xs',
                active
                  ? 'border-burgundy bg-burgundy text-ivory'
                  : complete
                    ? 'border-champagne/40 bg-champagne/10 text-burgundy'
                    : 'border-charcoal/10 bg-white text-charcoal/45',
              )}
            >
              <span
                className={cn(
                  'flex h-5 w-5 items-center justify-center rounded-full text-[10px]',
                  active ? 'bg-ivory/15' : complete ? 'bg-burgundy text-ivory' : 'bg-charcoal/5',
                )}
              >
                {complete ? <Check className="h-3 w-3" /> : index + 1}
              </span>
              <span className={cn(compact && 'hidden sm:inline')}>{step.label}</span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}
