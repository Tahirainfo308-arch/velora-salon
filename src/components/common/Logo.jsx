import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

export default function Logo({ to = '/', compact = false, inverted = false, className = '' }) {
  return (
    <Link to={to} className={cn('group inline-flex items-center gap-3', className)}>
      <span
        className={cn(
          'flex h-10 w-10 items-center justify-center rounded-[12px] border font-display text-lg transition-transform duration-300 group-hover:-translate-y-0.5',
          inverted
            ? 'border-ivory/25 bg-ivory/10 text-ivory'
            : 'border-burgundy/10 bg-burgundy text-ivory shadow-soft',
        )}
      >
        V
      </span>
      {!compact && (
        <span className="leading-none">
          <span
            className={cn(
              'block font-display text-xl tracking-[0.16em]',
              inverted ? 'text-ivory' : 'text-charcoal',
            )}
          >
            VELORA
          </span>
          <span
            className={cn(
              'mt-1 block text-[9px] font-medium uppercase tracking-[0.34em]',
              inverted ? 'text-ivory/60' : 'text-charcoal/45',
            )}
          >
            Salon OS
          </span>
        </span>
      )}
    </Link>
  )
}
