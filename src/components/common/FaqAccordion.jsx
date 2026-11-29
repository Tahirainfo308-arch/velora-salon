import { Fragment, useId, useState } from 'react'
import { AnimatePresence, motion } from '@/components/common/Motion'
import { ChevronDown } from '@/components/common/Icon'
import Card from '@/components/common/Card'
import { cn } from '@/utils/cn'

export default function FaqAccordion({
  items = [],
  defaultOpen = 0,
  allowMultiple = false,
  className,
  renderItem,
}) {
  const [openItems, setOpenItems] = useState(() => (defaultOpen === null ? [] : [defaultOpen]))
  const baseId = useId()

  const toggleItem = (index) => {
    setOpenItems((current) => {
      if (current.includes(index)) {
        return current.filter((item) => item !== index)
      }
      return allowMultiple ? [...current, index] : [index]
    })
  }

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item, index) => {
        const open = openItems.includes(index)
        const panelId = `${baseId}-panel-${index}`
        const buttonId = `${baseId}-button-${index}`

        const accordionItem = (
          <Card className="overflow-hidden">
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                onClick={() => toggleItem(index)}
                aria-expanded={open}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-7"
              >
                <span className="font-display text-lg leading-snug text-charcoal">{item.question}</span>
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors',
                    open ? 'border-burgundy bg-burgundy text-ivory' : 'border-charcoal/10 text-champagne-dark',
                  )}
                >
                  <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                >
                  <p className="border-t border-charcoal/10 px-6 py-5 text-sm leading-relaxed text-charcoal/60 sm:px-7">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        )

        return (
          <Fragment key={item.question}>
            {renderItem ? renderItem(accordionItem, index) : accordionItem}
          </Fragment>
        )
      })}
    </div>
  )
}
