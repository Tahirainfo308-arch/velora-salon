import { cn } from '@/utils/cn'

export function Card({ className, children, ...props }) {
  return (
    <div className={cn('surface-card', className)} {...props}>
      {children}
    </div>
  )
}

export function CardHeader({ title, description, action, className }) {
  return (
    <div className={cn('flex items-start justify-between gap-4 border-b border-charcoal/10 px-6 py-5', className)}>
      <div>
        <h3 className="font-display text-lg text-charcoal">{title}</h3>
        {description && <p className="mt-1 text-sm text-charcoal/50">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={cn('px-6 py-5', className)} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div className={cn('flex items-center justify-between gap-4 border-t border-charcoal/10 px-6 py-4', className)} {...props}>
      {children}
    </div>
  )
}

export default Card
