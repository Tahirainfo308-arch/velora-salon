import { ChevronLeft, ChevronRight } from '@/components/common/Icon'
import { Badge, Button } from '@/components/common'
import { cn } from '@/utils/cn'

const statusTones = {
  Active: 'success',
  Approved: 'success',
  Cancelled: 'danger',
  'Checked in': 'gold',
  Completed: 'success',
  Confirmed: 'success',
  New: 'gold',
  Paid: 'success',
  Pending: 'warning',
  Refunded: 'neutral',
}

export function StatusBadge({ status, className }) {
  return (
    <Badge tone={statusTones[status] || 'neutral'} dot className={className}>
      {status}
    </Badge>
  )
}

export function AdminPageHeader({ eyebrow = 'Admin', title, description, actions }) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 font-display text-3xl leading-tight text-charcoal sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 text-sm leading-relaxed text-charcoal/60">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </header>
  )
}

export function Pagination({ page, pageCount, total, pageSize, onChange }) {
  if (!pageCount || pageCount <= 1) return null

  const start = total ? (page - 1) * pageSize + 1 : 0
  const end = total ? Math.min(page * pageSize, total) : 0

  return (
    <div className="flex flex-col gap-3 border-t border-charcoal/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-charcoal/45">
        Showing {start}–{end} of {total}
      </p>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
          leftIcon={ChevronLeft}
        >
          Previous
        </Button>
        <span className="px-2 text-xs text-charcoal/55">
          {page} / {pageCount}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onChange(page + 1)}
          disabled={page >= pageCount}
          rightIcon={ChevronRight}
        >
          Next
        </Button>
      </div>
    </div>
  )
}

export function FilterSelect({ label, value, onChange, options, className }) {
  return (
    <label className={cn('block', className)}>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        className="field-control h-10 py-0 text-xs"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
