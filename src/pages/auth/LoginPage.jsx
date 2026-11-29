import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Apple, ArrowRight, Chrome, Eye, EyeOff } from 'lucide-react'
import { Badge, Button, Input } from '@/components/common'
import { loginSchema } from '@/lib/validation'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [socialProvider, setSocialProvider] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
  })

  const onSubmit = () => setSubmitted(true)

  return (
    <div>
      <p className="eyebrow">Welcome back</p>
      <h1 className="mt-4 font-display text-4xl leading-tight text-charcoal">Sign in to VELORA</h1>
      <p className="mt-3 text-sm leading-relaxed text-charcoal/55">
        Your salon, your team and your day — all in one place.
      </p>

      {submitted && (
        <div className="mt-6" aria-live="polite" role="status">
          <Badge tone="success" dot>
            Validation passed — authentication is not connected in this phase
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
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="At least 8 characters"
          autoComplete="current-password"
          error={errors.password?.message}
          rightAddon={
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal/40 hover:bg-ivory hover:text-charcoal"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
          {...register('password')}
        />

        <div className="flex items-center justify-between gap-4 text-xs">
          <label className="flex items-center gap-2 text-charcoal/60">
            <input type="checkbox" className="h-4 w-4 accent-burgundy" />
            Remember me
          </label>
          <Link to="/forgot-password" className="font-medium text-burgundy hover:text-burgundy-dark">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" size="lg" className="w-full" rightIcon={ArrowRight}>
          Sign in
        </Button>
      </form>

      <div className="mt-8 flex items-center gap-3">
        <span className="h-px flex-1 bg-charcoal/10" />
        <span className="text-[11px] uppercase tracking-[0.14em] text-charcoal/40">or continue with</span>
        <span className="h-px flex-1 bg-charcoal/10" />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          leftIcon={Chrome}
          onClick={() => setSocialProvider('Google')}
        >
          Google
        </Button>
        <Button
          type="button"
          variant="outline"
          leftIcon={Apple}
          onClick={() => setSocialProvider('Apple')}
        >
          Apple
        </Button>
      </div>
      {socialProvider && (
        <p className="mt-3 text-center text-xs text-charcoal/45">
          {socialProvider} sign-in is demo UI only — no external connection is made.
        </p>
      )}

      <p className="mt-8 text-center text-sm text-charcoal/50">
        New to VELORA?{' '}
        <Link to="/register" className="font-medium text-burgundy hover:text-burgundy-dark">
          Create an account
        </Link>
      </p>

      <div className="mt-8 rounded-card border border-charcoal/10 bg-ivory/70 p-4 text-xs leading-relaxed text-charcoal/50">
        Frontend demo: any valid email and a password of 8 or more characters will pass validation.
      </div>
    </div>
  )
}
