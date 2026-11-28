import Reveal from '@/components/landing/Reveal'
import { trustStats } from '@/data/landing'

export default function TrustStrip() {
  return (
    <section id="trust" className="border-y border-charcoal/10 bg-white">
      <div className="container-shell py-12">
        <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {trustStats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.06}
              className={`px-2 text-center lg:px-6 ${
                index > 0 ? 'lg:border-l lg:border-charcoal/10' : ''
              }`}
            >
              <p className="font-display text-3xl text-burgundy sm:text-4xl">{stat.value}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/55">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-charcoal/40">{stat.detail}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center text-[10px] uppercase tracking-[0.2em] text-charcoal/35">
          Illustrative demo metrics for design preview — not live data
        </p>
      </div>
    </section>
  )
}
