import { motion } from '@/components/common/Motion'
import { ArrowUpRight, Check, Sparkles } from '@/components/common/Icon'
import Badge from '@/components/common/Badge'
import Card from '@/components/common/Card'
import PageHeader from '@/components/common/PageHeader'

export default function PagePlaceholder({
  eyebrow = 'VELORA',
  title,
  description,
  points = [],
  highlight = 'Ready for the next design layer',
  note = 'This screen is wired into the router and shares the global design system.',
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-8"
    >
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={
          <Badge tone="gold" dot>
            Frontend foundation
          </Badge>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.5fr_0.7fr]">
        <Card className="p-7 sm:p-9">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose/60 text-burgundy">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="eyebrow">Screen scope</p>
              <p className="text-sm text-charcoal/50">Planned building blocks for this page</p>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 rounded-control border border-charcoal/10 bg-ivory/50 p-4"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-champagne/20 text-champagne-dark">
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-sm leading-relaxed text-charcoal/70">{point}</span>
              </div>
            ))}
          </div>
        </Card>

        <div className="relative overflow-hidden rounded-card border border-burgundy/20 bg-burgundy p-8 text-ivory shadow-lift">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-ivory/10" />
          <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full border border-ivory/10" />
          <div className="relative flex h-full flex-col justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-champagne-light">
                Structure status
              </p>
              <h2 className="mt-5 font-display text-2xl leading-snug">{highlight}</h2>
              <p className="mt-4 text-sm leading-relaxed text-ivory/65">{note}</p>
            </div>
            <div className="mt-10 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-champagne-light">
              Velora standard <ArrowUpRight className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
