import { forwardRef, useId } from 'react'
import { cn } from '@/utils/cn'

const Input = forwardRef(function Input(
  { label, hint, error, leftIcon: Icon, rightAddon, className, containerClassName, id, ...props },
  ref,
) {
  const generatedId = useId()
  const inputId = id || generatedId
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined

  return (
    <div className={cn('w-full', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="field-label">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40"
            aria-hidden="true"
          />
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            'field-control',
            Icon && 'pl-11',
            rightAddon && 'pr-12',
            error && 'border-red-400 focus:border-red-400 focus:ring-red-100',
            className,
          )}
          {...props}
        />
        {rightAddon && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">{rightAddon}</div>
        )}
      </div>
      {error ? (
        <p id={`${inputId}-error`} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="mt-1.5 text-xs text-charcoal/45">
          {hint}
        </p>
      ) : null}
    </div>
  )
})

export default Input
