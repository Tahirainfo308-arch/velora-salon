import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Card } from '@/components/common'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'
import { landingFaqs } from '@/data/landing'
import { cn } from '@/utils/cn'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="container-shell">
        <SectionIntro
          eyebrow="FAQ"
          title="The answers, beautifully simple."
          description="A few thoughtful notes about this VELORA frontend experience."
          align="center"
        />

        <div className="mx-auto mt-14 max-w-3xl space-y-3">
          {landingFaqs.map((faq, index) => {
            const open = openIndex === index
            return (
              <Reveal key={faq.question} delay={index * 0.03}>
                <Card className="overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : index)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-7"
                  >
                    <span className="font-display text-lg leading-snug text-charcoal">{faq.question}</span>
                    <span
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors',
                        open ? 'border-burgundy bg-burgundy text-ivory' : 'border-charcoal/10 text-champagne-dark',
                      )}
                    >
                      <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: 'easeOut' }}
                      >
                        <p className="border-t border-charcoal/10 px-6 py-5 text-sm leading-relaxed text-charcoal/60 sm:px-7">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
