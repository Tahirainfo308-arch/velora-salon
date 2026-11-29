import { Link } from '@/lib/router'
import { ArrowRight, FileText, ShieldCheck } from '@/components/common/Icon'
import { Button, Card, PageHeader } from '@/components/common'

const content = {
  terms: {
    eyebrow: 'Legal · Terms',
    title: 'Terms of service',
    description: 'The terms that govern your use of the VELORA platform.',
    icon: FileText,
    sections: [
      ['Agreement to terms', 'By creating an account or using VELORA, you agree to these terms and to use the platform only for lawful business purposes.'],
      ['Your workspace', 'You are responsible for the accuracy of the salon, client and team information you add, and for keeping your account credentials secure.'],
      ['Subscriptions and billing', 'Plans renew automatically unless cancelled before the next billing date. Fees are shown at checkout, and you can change your plan at any time.'],
      ['Changes', 'We may update these terms as the platform evolves. The current version is always shown here.'],
    ],
  },
  privacy: {
    eyebrow: 'Legal · Privacy',
    title: 'Privacy notice',
    description: 'How VELORA collects, uses and protects the information you trust us with.',
    icon: ShieldCheck,
    sections: [
      ['Information we collect', 'We collect account details, salon settings and the client, appointment and payment information you choose to add to your workspace.'],
      ['How we use it', 'We use this information to provide the platform, send service messages, generate insights and improve the experience for your team.'],
      ['Your control', 'You can review, correct or request deletion of your data at any time through your account settings or by contacting our team.'],
      ['Contact', 'For questions about this notice or your data, please use the contact page. Our team will respond within one business day.'],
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
