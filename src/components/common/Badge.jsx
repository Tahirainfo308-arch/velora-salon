import { cn } from '@/utils/cn'

const tones = {
  neutral: 'border-charcoal/10 bg-charcoal/5 text-charcoal/65',
  burgundy: 'border-burgundy/15 bg-burgundy/10 text-burgundy',
  gold: 'border-champagne/30 bg-champagne/15 text-champagne-dark',
  rose: 'border-rose bg-rose/60 text-burgundy',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  warning: 'border-amber-200 bg-amber-50 text-amber-700',
  danger: 'border-red-200 bg-red-50 text-red-700',
}

export default function Badge({ tone = 'neutral', dot = false, children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 text-[11px] font-medium leading-none',
        tones[tone],
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}
