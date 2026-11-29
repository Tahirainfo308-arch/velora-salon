import { Link } from 'react-router-dom'
import { ArrowRight, FileText, ShieldCheck } from 'lucide-react'
import { Button, Card, PageHeader } from '@/components/common'

const content = {
  terms: {
    eyebrow: 'Legal · Terms',
    title: 'Terms of service',
    description: 'The plain-language terms for exploring the VELORA demo experience.',
    icon: FileText,
    sections: [
      ['Demo environment', 'VELORA is a frontend product demonstration. No payment, booking confirmation email or external service is connected in this phase.'],
      ['Local data', 'Demo salon, booking and onboarding details are stored only in your browser localStorage. Clearing browser data removes them.'],
      ['Acceptable use', 'Please use the demo for evaluation purposes and do not enter sensitive personal or financial information.'],
      ['Changes', 'These terms may change as the product evolves. The current version is always shown here.'],
    ],
  },
  privacy: {
    eyebrow: 'Legal · Privacy',
    title: 'Privacy notice',
    description: 'How this frontend demo handles the information you choose to enter.',
    icon: ShieldCheck,
    sections: [
      ['What is collected', 'Only the details you type into demo forms, such as names, email addresses and appointment preferences.'],
      ['Where it stays', 'Data is saved locally in your browser. VELORA does not transmit it to a server in this phase.'],
      ['Your control', 'You can clear saved demo data at any time through your browser settings or by completing a new booking flow.'],
      ['Contact', 'For questions about this demo, use the contact page. No support ticket or account is created.'],
    ],
  },
}

export default function LegalPage({ type = 'terms' }) {
  const page = content[type]
  const Icon = page.icon

  return (
    <section className="mx-auto max-w-4xl">
      <PageHeader eyebrow={page.eyebrow} title={page.title} description={page.description} />

      <Card className="mt-10 p-7 sm:p-10">
        <div className="flex items-center gap-3 border-b border-charcoal/10 pb-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rose/60 text-burgundy">
            <Icon className="h-5 w-5" />
          </span>
          <p className="text-sm text-charcoal/55">Last updated · November 2026</p>
        </div>
        <div className="mt-8 space-y-8">
          {page.sections.map(([heading, body], index) => (
            <div key={heading} className="grid gap-3 sm:grid-cols-[auto_1fr] sm:gap-6">
              <span className="font-display text-lg text-champagne-dark">0{index + 1}</span>
              <div>
                <h2 className="font-display text-xl text-charcoal">{heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/60">{body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-charcoal/10 pt-7">
          <Button as={Link} to="/" rightIcon={ArrowRight}>Return home</Button>
        </div>
      </Card>
    </section>
  )
}
