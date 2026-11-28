import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { Badge, Button, Card, Input, PageHeader } from '@/components/common'
import { contactSchema } from '@/lib/validation'

const details = [
  { icon: Mail, label: 'Email', value: 'hello@velora.studio' },
  { icon: Phone, label: 'Phone', value: '+1 (310) 555 0188' },
  { icon: MapPin, label: 'Studio', value: 'Beverly Hills, Los Angeles' },
  { icon: Clock3, label: 'Hours', value: 'Mon–Sat · 9:00–19:00' },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  })

  const onSubmit = () => {
    setSubmitted(true)
    reset()
  }

  return (
    <section className="container-shell py-16 sm:py-20">
      <PageHeader
        eyebrow="Contact"
        title="We would love to hear from you"
        description="Share a note about your salon, your goals or the experience you want to create."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="h-fit p-7">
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

        <Card className="p-7 sm:p-9">
          {submitted && (
            <div className="mb-6">
              <Badge tone="success" dot>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Message captured locally — no backend connected yet
                </span>
              </Badge>
            </div>
          )}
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
            <label className="sm:col-span-2">
              <span className="field-label">Message</span>
              <textarea
                rows={5}
                placeholder="Tell us a little about your salon…"
                className="field-control resize-none"
                {...register('message')}
              />
            </label>
            <div className="sm:col-span-2">
              <Button type="submit" size="lg">
                Send message
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </section>
  )
}
