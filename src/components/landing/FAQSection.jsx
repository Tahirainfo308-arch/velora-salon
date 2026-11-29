import { FaqAccordion } from '@/components/common'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'
import { landingFaqs } from '@/data/landing'

export default function FAQSection() {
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
          <FaqAccordion
            items={landingFaqs}
            defaultOpen={0}
            renderItem={(item, index) => <Reveal delay={index * 0.03}>{item}</Reveal>}
          />
        </div>
      </div>
    </section>
  )
}
