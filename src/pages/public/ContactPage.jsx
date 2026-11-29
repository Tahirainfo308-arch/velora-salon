import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Clock3, Mail, MapPin, Phone, Send } from 'lucide-react'
import { Badge, Button, Card, FaqAccordion, Input, PageHeader } from '@/components/common'
import { contactSchema } from '@/lib/validation'
import SectionIntro from '@/components/landing/SectionIntro'

const details = [
  { icon: Mail, label: 'Email', value: 'hello@velora.studio' },
  { icon: Phone, label: 'Phone', value: '+1 (310) 555 0188' },
  { icon: MapPin, label: 'Studio', value: 'Beverly Hills, Los Angeles' },
]

const businessHours = [
  { day: 'Monday – Friday', time: '9:00 – 19:00' },
  { day: 'Saturday', time: '10:00 – 17:00' },
  { day: 'Sunday', time: 'By appointment' },
]

const contactFaqs = [
  {
    question: 'When can I expect a reply?',
    answer:
      'For this frontend concept, submissions are validated and confirmed locally. No message is sent and no data leaves the browser.',
  },
  {
    question: 'Can I book a demo through this form?',
    answer:
      'Yes. Choose “Book a demo” as the subject and our demo team profile will be shown in the next stage of the product.',
  },
  {
    question: 'Do you support salon onboarding questions?',
    answer:
      'Absolutely. Select “Onboarding” as the subject, or explore the six-step onboarding flow directly from the navigation.',
  },
  {
    question: 'Where is VELORA based?',
    answer:
      'The concept studio is based in Beverly Hills, Los Angeles, with demo locations in New York and London.',
  },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [lastEmail, setLastEmail] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  })

  const onSubmit = (values) => {
    setLastEmail(values.email)
    setSubmitted(true)
    reset()
  }

  const handleAnotherMessage = () => {
    setSubmitted(false)
    setLastEmail('')
  }

  return (
    <>
      <section className="bg-ivory py-16 sm:py-20">
        <div className="container-shell">
          <PageHeader
            eyebrow="Contact"
            title="We would love to hear from you"
            description="Share a note about your salon, your goals or the experience you want to create. Every detail stays safely in this browser demo."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-6">
              <Card className="p-7">
                <p className="font-display text-2xl text-charcoal">VELORA Studio</p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/55">
                  Our team is available for product questions, onboarding and partnership enquiries.
                </p>
                <div className="mt-8 space-y-5">
                  {details.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/35">
                          {label}
                        </p>
                        <p className="mt-1 text-sm text-charcoal/70">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-burgundy/10 text-burgundy">
                    <Clock3 className="h-4 w-4" />
                  </span>
                  <h2 className="font-display text-xl text-charcoal">Business hours</h2>
                </div>
                <div className="mt-6 space-y-3">
                  {businessHours.map((entry) => (
                    <div
                      key={entry.day}
                      className="flex items-center justify-between gap-4 border-b border-charcoal/5 pb-3 last:border-b-0 last:pb-0"
                    >
                      <span className="text-sm text-charcoal/60">{entry.day}</span>
                      <span className="text-sm font-medium text-charcoal">{entry.time}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card className="p-7 sm:p-9">
              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center" aria-live="polite" role="status">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h2 className="mt-6 font-display text-3xl text-charcoal">Message captured</h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-charcoal/60">
                    Thank you. We have validated your note locally
                    {lastEmail ? ` for ${lastEmail}` : ''}. No backend is connected in this phase,
                    so nothing has been sent.
                  </p>
                  <div className="mt-7">
                    <Badge tone="success" dot>
                      Frontend success state
                    </Badge>
                  </div>
                  <Button variant="outline" className="mt-8" onClick={handleAnotherMessage}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
                  <Input
                    label="Full name"
                    placeholder="Avery Stone"
                    error={errors.name?.message}
                    {...register('name')}
                  />
                  <Input
                    label="Email address"
                    type="email"
                    placeholder="avery@salon.com"
                    error={errors.email?.message}
                    {...register('email')}
                  />
                  <Input
                    label="Subject"
                    placeholder="Onboarding enquiry"
                    error={errors.subject?.message}
                    containerClassName="sm:col-span-2"
                    {...register('subject')}
                  />
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-message" className="field-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={6}
                      placeholder="Tell us a little about your salon…"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`field-control resize-none ${
                        errors.message ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : ''
                      }`}
                      {...register('message')}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-red-600">
                        {errors.message.message}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <Button type="submit" size="lg" leftIcon={Send}>
                      Send message
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <SectionIntro
            eyebrow="Contact FAQ"
            title="Before you write."
            description="A few quick answers about how this demo contact experience works."
          />
          <FaqAccordion items={contactFaqs} />
        </div>
      </section>
    </>
  )
}
