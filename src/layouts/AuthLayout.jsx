import { Outlet } from 'react-router-dom'
import { ShieldCheck, Sparkles, Star } from 'lucide-react'
import { Badge, Logo } from '@/components/common'

const highlights = [
  {
    icon: Sparkles,
    title: 'Beautifully considered',
    description: 'Every detail designed for modern beauty businesses.',
  },
  {
    icon: ShieldCheck,
    title: 'Built with care',
    description: 'Calm foundations for client data and daily operations.',
  },
  {
    icon: Star,
    title: 'Loved by salons',
    description: 'Trusted by independent studios and luxury groups.',
  },
]

export default function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-[0.9fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-burgundy px-12 py-12 text-ivory lg:flex lg:flex-col lg:justify-between">
        <img
          src="/images/salon-interior.jpg"
          alt="Refined salon interior"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy/95 via-burgundy/85 to-burgundy-dark" aria-hidden="true" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-ivory/10" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-20 h-[28rem] w-[28rem] rounded-full border border-ivory/10" aria-hidden="true" />
        <div className="absolute right-16 top-1/3 h-52 w-52 rounded-full border border-champagne/20" aria-hidden="true" />

        <div className="relative flex items-center justify-between">
          <Logo inverted />
          <Badge tone="gold" className="border-champagne/30 bg-champagne/10 text-champagne-light">
            VELORA OS
          </Badge>
        </div>

        <div className="relative max-w-md">
          <p className="font-display text-5xl leading-[1.1]">
            The art of running
            <br />
            a beautiful salon.
          </p>
          <p className="mt-6 text-sm leading-relaxed text-ivory/60">
            One calm workspace for appointments, clients, your team and every detail in between.
          </p>

          <div className="mt-12 space-y-6">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/15 bg-ivory/5 text-champagne-light">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium">{title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ivory/50">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/45">
          <span className="h-px flex-1 bg-ivory/10" />
          Quietly powerful. Effortlessly elegant.
          <span className="h-px flex-1 bg-ivory/10" />
        </div>
      </aside>

      <main className="flex flex-col px-5 py-8 sm:px-10 lg:px-14">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="my-auto w-full py-12">
            <Outlet />
          </div>
          <p className="text-xs text-charcoal/40">
            © {new Date().getFullYear()} VELORA. All rights reserved.
          </p>
        </div>
      </main>
    </div>
  )
}
