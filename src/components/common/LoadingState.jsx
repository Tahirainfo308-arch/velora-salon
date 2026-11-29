import { Loader2 } from '@/components/common/Icon'
import { cn } from '@/utils/cn'

export default function LoadingState({ label = 'Loading…', className }) {
  return (
    <div
      role="status"
      className={cn(
        'flex min-h-[220px] w-full flex-col items-center justify-center gap-3 rounded-card border border-dashed border-charcoal/15 bg-white/60',
        className,
      )}
    >
      <Loader2 className="h-5 w-5 animate-spin text-champagne-dark" />
      <span className="text-sm text-charcoal/55">{label}</span>
    </div>
  )
}
