import { Inbox } from '@/components/common/Icon'
import { cn } from '@/utils/cn'

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'Nothing here yet',
  description,
  action,
  className,
}) {
  return (
    <div
      className={cn(
        'flex min-h-[260px] w-full flex-col items-center justify-center rounded-card border border-dashed border-charcoal/15 bg-white/60 px-6 py-12 text-center',
        className,
      )}
    >
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose/60 text-burgundy">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="font-display text-lg text-charcoal">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm text-charcoal/55">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
