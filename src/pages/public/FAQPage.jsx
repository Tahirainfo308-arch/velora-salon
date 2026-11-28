import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Card, PageHeader } from '@/components/common'
import { cn } from '@/utils/cn'

const faqs = [
  {
    question: 'Is this phase connected to a backend?',
    answer:
      'No. This is a frontend-only foundation with all screens, layouts, reusable components and route structure in place.',
  },
  {
    question: 'How many screens are included?',
    answer:
      'Twenty-eight product screens across public website, authentication, admin dashboard and customer booking, plus a not-found fallback.',
  },
  {
    question: 'Which technologies are configured?',
    answer:
      'React with Vite, Tailwind CSS, React Router, Lucide icons, Framer Motion, Recharts, React Hook Form and Zod.',
  },
  {
    question: 'Can the design system be extended?',
    answer:
      'Yes. Brand colours, typography, radii, shadows and component variants are centralized for consistent expansion.',
  },
  {
    question: 'Is the booking journey responsive?',
    answer:
      'Yes. Booking uses a dedicated layout with a progress stepper that adapts to smaller screens.',
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="container-shell py-16 sm:py-20">
      <PageHeader
        eyebrow="FAQ"
        title="A few thoughtful answers"
        description="The essentials about this frontend foundation and how the structure is organized."
      />

      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {faqs.map((faq, index) => {
          const open = openIndex === index
          return (
            <Card key={faq.question} className="overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
              >
                <span className="font-display text-lg text-charcoal">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-champagne-dark transition-transform',
                    open && 'rotate-180',
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p className="border-t border-charcoal/10 px-6 py-5 text-sm leading-relaxed text-charcoal/60">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
