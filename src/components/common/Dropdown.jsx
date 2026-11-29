import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from '@/components/common/Motion'
import { ChevronDown, MoreHorizontal } from '@/components/common/Icon'
import { useClickOutside } from '@/hooks/useClickOutside'
import { cn } from '@/utils/cn'

export default function Dropdown({ trigger, items = [], label, align = 'right', className }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)
  const triggerRef = useRef(null)
  const menuRef = useRef(null)
  const focusOnOpenRef = useRef(null)

  useClickOutside(
    containerRef,
    () => setOpen(false),
    open,
  )

  useEffect(() => {
    if (!open || !focusOnOpenRef.current) return

    const position = focusOnOpenRef.current
    focusOnOpenRef.current = null

    const menuItems = Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]') ?? [])
    const target = position === 'last' ? menuItems[menuItems.length - 1] : menuItems[0]
    target?.focus()
  }, [open])

  const getMenuItems = () => Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]') ?? [])

  const handleTriggerKeyDown = (event) => {
    if (event.key === 'Escape') {
      if (open) {
        event.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      }
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (open) {
        setOpen(false)
        return
      }
      focusOnOpenRef.current = 'first'
      setOpen(true)
      return
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        focusOnOpenRef.current = event.key === 'ArrowUp' ? 'last' : 'first'
        setOpen(true)
        return
      }

      const menuItems = getMenuItems()
      const target = event.key === 'ArrowUp' ? menuItems[menuItems.length - 1] : menuItems[0]
      target?.focus()
    }
  }

  const handleMenuKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      triggerRef.current?.focus()
      return
    }

    const menuItems = getMenuItems()
    if (!menuItems.length) return

    const currentIndex = menuItems.indexOf(document.activeElement)

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      menuItems[currentIndex === -1 ? 0 : (currentIndex + 1) % menuItems.length].focus()
    } else if (event.key === 'ArrowUp') {
      const previousIndex =
        currentIndex === -1
          ? menuItems.length - 1
          : (currentIndex - 1 + menuItems.length) % menuItems.length
      event.preventDefault()
      menuItems[previousIndex].focus()
    } else if (event.key === 'Home') {
      event.preventDefault()
      menuItems[0].focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      menuItems[menuItems.length - 1].focus()
    }
  }

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={handleTriggerKeyDown}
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
            ref={menuRef}
            role="menu"
            onKeyDown={handleMenuKeyDown}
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
