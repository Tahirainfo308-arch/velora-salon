import { forwardRef } from 'react'
import { Link } from '@/lib/router'
import { Loader2 } from '@/components/common/Icon'
import { cn } from '@/utils/cn'

const variants = {
  primary:
    'bg-burgundy text-ivory shadow-soft hover:bg-burgundy-dark hover:shadow-lift active:translate-y-px',
  secondary: 'bg-rose text-burgundy hover:bg-champagne-light active:translate-y-px',
  outline:
    'border border-charcoal/15 bg-white text-charcoal hover:border-champagne hover:bg-ivory active:translate-y-px',
  ghost: 'text-charcoal/70 hover:bg-charcoal/5 hover:text-charcoal',
  ghostLight: 'border border-ivory/20 text-ivory hover:bg-ivory/10 hover:text-ivory',
  gold: 'bg-sunshine text-charcoal shadow-soft hover:bg-coral hover:text-charcoal hover:shadow-lift',
  warm: 'bg-gradient-to-r from-sunshine via-coral to-crimson text-ivory shadow-soft hover:brightness-105 hover:shadow-lift active:translate-y-px',
}

const sizes = {
  sm: 'h-10 px-4 text-xs sm:h-9',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-sm',
  icon: 'h-11 w-11 sm:h-10 sm:w-10',
}

const Button = forwardRef(function Button(
  {
    as,
    variant = 'primary',
    size = 'md',
    loading = false,
    leftIcon: LeftIcon,
    rightIcon: RightIcon,
    className,
    children,
    disabled,
    ...props
  },
  ref,
) {
  const Component = as || 'button'
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-control font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/40 disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  )

  const content = (
    <>
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : LeftIcon ? (
        <LeftIcon className="h-4 w-4" aria-hidden="true" />
      ) : null}
      {children ? <span>{children}</span> : null}
      {!loading && RightIcon ? <RightIcon className="h-4 w-4" aria-hidden="true" /> : null}
    </>
  )

  if (Component === Link) {
    return (
      <Link ref={ref} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <Component
      ref={ref}
      className={classes}
      {...(Component === 'button' ? { disabled: disabled || loading } : { 'aria-disabled': disabled || loading })}
      {...props}
    >
      {content}
    </Component>
  )
})

export default Button
