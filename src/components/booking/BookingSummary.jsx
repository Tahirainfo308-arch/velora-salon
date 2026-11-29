import {
  CalendarDays,
  Check,
  ClipboardList,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserRound,
} from '@/components/common/Icon'
import { Badge } from '@/components/common'
import { salons, services, stylists } from '@/data/booking'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { cn } from '@/utils/cn'

export default function BookingSummary({ draft, title = 'Your selection', action, className }) {
  const salon = salons.find((item) => item.id === draft.salonId)
  const service = services.find((item) => item.id === draft.serviceId)
  const stylist = stylists.find((item) => item.id === draft.stylistId)

  const rows = [
    { icon: MapPin, label: 'Salon', value: salon?.name },
    { icon: Sparkles, label: 'Service', value: service?.name },
    { icon: UserRound, label: 'Specialist', value: stylist?.name },
    {
      icon: CalendarDays,
      label: 'Date',
      value: draft.date ? formatDate(draft.date, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : '',
    },
    { icon: Clock3, label: 'Time', value: draft.time },
    { icon: Mail, label: 'Email', value: draft.customer?.email },
    { icon: Phone, label: 'Phone', value: draft.customer?.phone },
  ]

  return (
    <aside className={cn('h-fit rounded-panel border border-ivory/10 bg-burgundy p-7 text-ivory shadow-lift lg:sticky lg:top-28', className)}>
      <div className="flex items-center justify-between gap-3">
        <Badge tone="gold" className="border-champagne/30 bg-champagne/10 text-champagne-light">
          {title}
        </Badge>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-ivory/65">
          <Check className="h-3.5 w-3.5 text-champagne-light" /> VELORA
        </span>
      </div>

      <div className="mt-7 space-y-4">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start justify-between gap-4 border-b border-ivory/10 pb-4 last:border-b-0 last:pb-0">
            <span className="flex items-center gap-2 text-xs text-ivory/65">
              <Icon className="h-3.5 w-3.5" />
              {label}
            </span>
            <span className="max-w-[60%] text-right text-sm font-medium">{value || 'Not selected'}</span>
          </div>
        ))}
        {draft.customer?.requests && (
          <div className="flex items-start justify-between gap-4 border-t border-ivory/10 pt-4">
            <span className="flex items-center gap-2 text-xs text-ivory/65">
              <ClipboardList className="h-3.5 w-3.5" />
              Requests
            </span>
            <span className="max-w-[60%] text-right text-xs leading-relaxed text-ivory/75">
              {draft.customer.requests}
            </span>
          </div>
        )}
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-ivory/15 pt-5">
        <span className="text-xs uppercase tracking-[0.14em] text-ivory/65">Total</span>
        <span className="font-display text-3xl text-champagne-light">
          {service ? formatCurrency(service.priceValue) : '—'}
        </span>
      </div>
      <p className="mt-2 text-[11px] text-ivory/60">Your reservation is held for your visit.</p>

      {action && <div className="mt-8">{action}</div>}
    </aside>
  )
}
