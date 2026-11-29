import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import { Badge, Button, Input } from '@/components/common'
import { registerSchema } from '@/lib/validation'

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const {
    register: formRegister,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur',
  })

  const onSubmit = () => setSubmitted(true)

  const passwordToggle = (
    <button
      type="button"
      onClick={() => setShowPassword((value) => !value)}
      aria-label={showPassword ? 'Hide password' : 'Show password'}
      className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal/40 hover:bg-ivory hover:text-charcoal"
    >
      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  )

  return (
    <div>
      <p className="eyebrow">Create your account</p>
      <h1 className="mt-4 font-display text-4xl leading-tight text-charcoal">Begin with VELORA</h1>
      <p className="mt-3 text-sm leading-relaxed text-charcoal/55">
        Set up your workspace in a few composed steps.
      </p>

      {submitted && (
        <div className="mt-6" aria-live="polite" role="status">
          <Badge tone="success" dot>
            Details validated — account creation is not connected yet
          </Badge>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-9 space-y-5">
        <Input
          label="Full name"
          placeholder="Avery Stone"
          autoComplete="name"
          error={errors.fullName?.message}
          {...formRegister('fullName')}
        />
        <Input
          label="Work email"
          type="email"
          placeholder="avery@salon.com"
          autoComplete="email"
          error={errors.email?.message}
          {...formRegister('email')}
        />
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          error={errors.password?.message}
          rightAddon={passwordToggle}
          {...formRegister('password')}
        />
        <Input
          label="Confirm password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Repeat your password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...formRegister('confirmPassword')}
        />
        <div>
          <label className="flex items-start gap-3 text-xs leading-relaxed text-charcoal/60">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 accent-burgundy"
              {...formRegister('terms')}
            />
            <span>
              I agree to the{' '}
              <Link to="/terms" className="font-medium text-burgundy hover:text-burgundy-dark">
                terms of service
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="font-medium text-burgundy hover:text-burgundy-dark">
                privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.terms && <p className="mt-1.5 text-xs text-red-600">{errors.terms.message}</p>}
        </div>
        <Button type="submit" size="lg" className="w-full" rightIcon={ArrowRight}>
          Create account
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-charcoal/50">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-burgundy hover:text-burgundy-dark">
          Sign in
        </Link>
      </p>
    </div>
  )
}
