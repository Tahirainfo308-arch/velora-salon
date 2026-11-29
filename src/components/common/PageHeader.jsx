import { motion } from '@/components/common/Motion'
import { cn } from '@/utils/cn'

export default function PageHeader({ eyebrow, title, description, actions, className }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn('flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between', className)}
    >
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h1 className="heading-display text-3xl leading-tight sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 text-sm leading-relaxed text-charcoal/60 sm:text-base">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </motion.header>
  )
}
