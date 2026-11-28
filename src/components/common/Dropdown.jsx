import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MoreHorizontal } from 'lucide-react'
import { useClickOutside } from '@/hooks/useClickOutside'
import { cn } from '@/utils/cn'

export default function Dropdown({ trigger, items = [], label, align = 'right', className }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  useClickOutside(
    containerRef,
    () => setOpen(false),
    open,
  )

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex h-10 items-center gap-2 rounded-control border border-charcoal/10 bg-white px-3 text-sm text-charcoal/70 transition-colors hover:border-champagne/50 hover:text-charcoal"
      >
        {trigger || (
          <>
            <MoreHorizontal className="h-4 w-4" />
            {label}
          </>
        )}
        <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className={cn(
              'absolute z-40 mt-2 min-w-[190px] rounded-card border border-charcoal/10 bg-white p-1.5 shadow-lift',
              align === 'left' ? 'left-0' : 'right-0',
            )}
          >
            {items.map((item, index) =>
              item.divider ? (
                <div key={`divider-${index}`} className="my-1 h-px bg-charcoal/10" />
              ) : (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpen(false)
                    item.onClick?.()
                  }}
                  className="flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-left text-sm text-charcoal/70 transition-colors hover:bg-ivory hover:text-charcoal"
                >
                  {item.icon && <item.icon className="h-4 w-4 text-charcoal/45" />}
                  {item.label}
                </button>
              ),
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
