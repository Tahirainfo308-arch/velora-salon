import { Link } from '@/lib/router'
import { ArrowRight, Sparkles } from '@/components/common/Icon'
import { Button } from '@/components/common'
import Reveal from '@/components/landing/Reveal'

export default function FinalCtaSection() {
  return (
    <section id="get-started" className="bg-gradient-to-br from-plum via-burgundy to-crimson/50 py-20 text-ivory sm:py-24">
      <div className="container-shell">
        <Reveal className="relative overflow-hidden rounded-panel border border-ivory/15 px-7 py-14 text-center sm:px-14 sm:py-20">
          <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full border border-ivory/10" aria-hidden="true" />
          <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-sunshine/25" aria-hidden="true" />
          <div className="absolute left-1/2 top-0 h-px w-32 -translate-x-1/2 bg-gradient-to-r from-crimson via-coral to-sunshine" aria-hidden="true" />

          <div className="relative">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sunshine/50 bg-ivory/5 text-sunshine">
              <Sparkles className="h-4 w-4" />
            </span>
            <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-light">
              Begin with VELORA
            </p>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Your Salon Deserves Better.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-ivory/60 sm:text-base">
              Bring your appointments, clients, team and revenue into one refined space. The future
              of beauty business is calm, clear and beautifully managed.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button as={Link} to="/register" variant="warm" size="lg" rightIcon={ArrowRight}>
                Start Free
              </Button>
              <Button
                as={Link}
                to="/contact"
                variant="ghostLight"
                size="lg"
              >
                Talk to Sales
              </Button>
            </div>
            <p className="mt-7 text-[10px] uppercase tracking-[0.18em] text-ivory/40">
              A refined workspace for modern salons
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
