import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from 'lucide-react'
import { Button, Input } from '@/components/common'
import { forgotPasswordSchema } from '@/lib/validation'

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'onBlur',
  })

  const onSubmit = (values) => {
    setEmail(values.email)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div>
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <p className="eyebrow mt-7">Confirmation</p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-charcoal">Check your inbox</h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/55">
          We validated <span className="font-medium text-charcoal">{email}</span>. In a live product,
          a reset link would be sent there. This frontend demo does not send emails.
        </p>

        <div className="mt-8 rounded-card border border-charcoal/10 bg-ivory/70 p-4 text-xs leading-relaxed text-charcoal/50">
          Frontend simulation only — no message has been sent and no account data is changed.
        </div>

        <Link
          to="/login"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-burgundy hover:text-burgundy-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>
      </div>
    )
  }

  return (
    <div>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose/60 text-burgundy">
        <Mail className="h-5 w-5" />
      </span>
      <p className="eyebrow mt-7">Password reset</p>
      <h1 className="mt-4 font-display text-4xl leading-tight text-charcoal">Reset your password</h1>
      <p className="mt-3 text-sm leading-relaxed text-charcoal/55">
        Enter your work email and we will prepare a secure reset link in the next phase.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-9 space-y-5">
        <Input
          label="Email address"
          type="email"
          placeholder="avery@salon.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <Button type="submit" size="lg" className="w-full" rightIcon={ArrowRight}>
          Continue
        </Button>
      </form>

      <Link
        to="/login"
        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-burgundy hover:text-burgundy-dark"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to sign in
      </Link>
    </div>
  )
}
