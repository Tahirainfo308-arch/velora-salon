import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Check } from 'lucide-react'
import { Badge, Button, Input } from '@/components/common'
import { onboardingSchema } from '@/lib/validation'

const steps = ['Salon details', 'Owner', 'Workspace', 'Review']

export default function SalonOnboardingPage() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(onboardingSchema),
    mode: 'onBlur',
  })

  const onSubmit = () => setSubmitted(true)

  return (
    <div>
      <p className="eyebrow">Salon onboarding</p>
      <h1 className="mt-4 font-display text-4xl leading-tight text-charcoal">Welcome to the atelier</h1>
      <p className="mt-3 text-sm leading-relaxed text-charcoal/55">
        Tell us a little about your salon. This form demonstrates validation without any data being
        stored.
      </p>

      <ol className="mt-8 flex flex-wrap gap-2">
        {steps.map((step, index) => (
          <li
            key={step}
            className={`flex items-center gap-2 rounded-pill border px-3 py-1.5 text-[11px] font-medium ${
              index === 0
                ? 'border-burgundy bg-burgundy text-ivory'
                : 'border-charcoal/10 bg-white text-charcoal/45'
            }`}
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/15 text-[9px]">
              {index === 0 ? <Check className="h-2.5 w-2.5" /> : index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>

      {submitted && (
        <div className="mt-6">
          <Badge tone="success" dot>
            Salon details validated — onboarding is not connected yet
          </Badge>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
        <Input
          label="Salon name"
          placeholder="VELORA Maison"
          error={errors.salonName?.message}
          {...register('salonName')}
        />
        <Input
          label="Owner name"
          placeholder="Avery Stone"
          error={errors.ownerName?.message}
          {...register('ownerName')}
        />
        <Input
          label="Work email"
          type="email"
          placeholder="avery@salon.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="City"
          placeholder="Los Angeles"
          error={errors.city?.message}
          {...register('city')}
        />
        <Button type="submit" size="lg" className="w-full" rightIcon={ArrowRight}>
          Continue setup
        </Button>
      </form>
    </div>
  )
}
