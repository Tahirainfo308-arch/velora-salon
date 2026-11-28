import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  ArrowUpRight,
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { Button, Logo } from '@/components/common'
import { footerLinkGroups } from '@/data/navigation'
import { newsletterSchema } from '@/lib/validation'
import { cn } from '@/utils/cn'

const socialLinks = [
  { label: 'Instagram', icon: Instagram },
  { label: 'Facebook', icon: Facebook },
  { label: 'LinkedIn', icon: Linkedin },
]

export default function PublicFooter() {
  const [subscribed, setSubscribed] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(newsletterSchema),
    mode: 'onBlur',
  })

  const onSubmit = () => {
    setSubscribed(true)
    reset()
  }

  return (
    <footer className="border-t border-charcoal/10 bg-burgundy text-ivory">
      <div className="container-shell py-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo inverted to="/#home" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/60">
              A refined operating system for modern salons — appointments, clients, payments and
              growth, composed in one calm workspace.
            </p>
            <div className="mt-7 space-y-3 text-sm text-ivory/60">
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-champagne-light" />
                Beverly Hills · New York · London
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-champagne-light" />
                hello@velora.studio
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-champagne-light" />
                +1 (310) 555 0188
              </p>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {footerLinkGroups.map((group) => (
              <div key={group.label}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-light">
                  {group.label}
                </h3>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-ivory/60 transition-colors hover:text-ivory"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-ivory/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ivory/45">© {new Date().getFullYear()} VELORA. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, icon: Icon }) => (
              <a
                key={label}
                href="#top"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory/60 transition-colors hover:border-champagne hover:text-ivory"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-shell flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg">Notes from the atelier</p>
            <p className="mt-1 text-xs text-ivory/50">Quiet product updates, twice a month.</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full max-w-md">
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <input
                  type="email"
                  aria-label="Email address"
                  aria-invalid={Boolean(errors.email)}
                  placeholder="Your email address"
                  className={cn(
                    'h-11 w-full rounded-control border bg-ivory/5 px-4 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none',
                    errors.email
                      ? 'border-red-300 focus:border-red-300'
                      : 'border-ivory/15 focus:border-champagne',
                  )}
                  {...register('email')}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-200">{errors.email.message}</p>
                )}
                {subscribed && !errors.email && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-champagne-light">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Subscribed locally — no backend connected
                  </p>
                )}
              </div>
              <Button type="submit" variant="gold" rightIcon={ArrowUpRight} className="shrink-0">
                Subscribe
              </Button>
            </div>
          </form>
        </div>
      </div>
    </footer>
  )
}
