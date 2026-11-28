import { Star } from 'lucide-react'
import { Avatar, Card } from '@/components/common'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'
import { testimonials } from '@/data/landing'

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24">
      <div className="container-shell">
        <SectionIntro
          eyebrow="Kind words"
          title="Loved by people who care about the details."
          description="Sample voices from imagined VELORA salons — created to show how testimonials will feel in the product."
          align="center"
        />
        <p className="mt-4 text-center text-[10px] uppercase tracking-[0.2em] text-charcoal/35">
          Demo testimonials — not real customer stories
        </p>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.06}>
              <Card className="flex h-full flex-col p-7 sm:p-8">
                <div className="flex items-center gap-1 text-champagne-dark">
                  {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-6 flex-1 font-display text-lg leading-relaxed text-charcoal/75">
                  “{testimonial.quote}”
                </p>
                <div className="mt-8 flex items-center gap-3 border-t border-charcoal/10 pt-5">
                  <Avatar name={testimonial.name} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-charcoal">{testimonial.name}</p>
                    <p className="truncate text-xs text-charcoal/45">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
