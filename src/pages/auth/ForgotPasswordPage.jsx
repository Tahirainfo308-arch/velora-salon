import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, Mail } from 'lucide-react'
import { Badge, Button, Input } from '@/components/common'
import { forgotPasswordSchema } from '@/lib/validation'

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'onBlur',
  })

  const onSubmit = () => setSubmitted(true)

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

      {submitted && (
        <div className="mt-6">
          <Badge tone="success" dot>
            Email validated — no message has been sent
          </Badge>
        </div>
      )}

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
