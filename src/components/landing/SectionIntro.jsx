import Reveal from '@/components/landing/Reveal'
import { cn } from '@/utils/cn'

export default function SectionIntro({ eyebrow, title, description, align = 'left', className }) {
  return (
    <Reveal
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl',
        className,
      )}
    >
      <p className="eyebrow flex items-center gap-3">
        {align === 'center' && <span className="h-px w-6 bg-champagne" />}
        {eyebrow}
        {align === 'center' && <span className="h-px w-6 bg-champagne" />}
      </p>
      <h2 className="mt-5 font-display text-4xl leading-tight text-charcoal sm:text-5xl">{title}</h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-charcoal/60">{description}</p>
      )}
    </Reveal>
  )
}
