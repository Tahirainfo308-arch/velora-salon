import { Link } from '@/lib/router'
import { motion } from '@/components/common/Motion'
import { ArrowRight, Check, Sparkles, Star } from '@/components/common/Icon'
import { Avatar, Button } from '@/components/common'

const trustIndicators = ['Loved by salon owners', 'No credit card needed', 'Built for modern studios']

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-ivory">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.16] mix-blend-multiply"
        style={{ backgroundImage: "url('/images/hero-background.jpg')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/95 to-ivory/65" aria-hidden="true" />
      <div className="absolute -left-40 top-24 h-96 w-96 rounded-full border border-coral/30" aria-hidden="true" />
      <div className="absolute -right-52 -top-40 h-[34rem] w-[34rem] rounded-full border border-sunshine/50" aria-hidden="true" />
      <div className="absolute bottom-10 right-1/4 h-2 w-2 rotate-45 bg-crimson" aria-hidden="true" />

      <div className="container-shell relative grid gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-crimson via-coral to-sunshine" />
            The future of salon management
          </p>
          <h1 className="mt-7 max-w-2xl font-display text-5xl leading-[1.04] text-charcoal sm:text-6xl lg:text-[4.4rem]">
            Beauty Business,
            <span className="block bg-gradient-to-r from-crimson via-coral to-sunshine bg-clip-text text-transparent">
              Beautifully Managed.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-charcoal/60 sm:text-lg">
            Manage appointments, clients, employees and revenue from one refined workspace —
            designed for beauty businesses that care about every detail.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button as={Link} to="/register" variant="warm" size="lg" rightIcon={ArrowRight}>
              Start Free
            </Button>
            <Button as={Link} to="/#platform" variant="outline" size="lg">
              Explore Platform
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {['Amelia Hart', 'Sofia Bennett', 'Isla Morgan'].map((name) => (
                  <Avatar key={name} name={name} size="sm" />
                ))}
              </div>
              <div className="flex items-center gap-1 text-crimson">
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star key={index} className="h-3.5 w-3.5 fill-current" />
                ))}
                <span className="ml-1 text-xs text-charcoal/50">4.9 / 5</span>
              </div>
            </div>
            <div className="hidden h-8 w-px bg-charcoal/10 sm:block" />
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {trustIndicators.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5 text-xs text-charcoal/50">
                  <Check className="h-3.5 w-3.5 text-crimson" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full border border-sunshine/70" aria-hidden="true" />
          <div className="absolute -bottom-10 -right-6 h-36 w-36 rounded-full border border-sunshine/50" aria-hidden="true" />
          <div className="absolute -right-4 top-10 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-sunshine bg-ivory text-crimson shadow-soft" aria-hidden="true">
            <Sparkles className="h-4 w-4" />
          </div>

          <div className="relative overflow-hidden rounded-panel border border-sunshine/50 bg-white p-2 shadow-lift">
            <img
              src="/images/hero-beauty-portrait.jpg"
              alt="Client receiving a signature hair styling service in a refined salon"
              width="1000"
              height="1250"
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-[14px] object-cover"
            />
          </div>

          <div className="absolute -bottom-7 -left-4 w-56 rounded-card border border-charcoal/10 bg-white p-4 shadow-lift sm:-left-8">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/40">
                Today’s book
              </p>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </div>
            <p className="mt-2 font-display text-2xl text-charcoal">12 appointments</p>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ivory">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-crimson via-coral to-sunshine" />
            </div>
            <p className="mt-2 text-[10px] text-charcoal/45">9 confirmed · 3 pending</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
