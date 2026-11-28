import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function AboutPage() {
  return (
    <PagePlaceholder
      eyebrow="About us"
      title="Made for the people behind the chair"
      description="VELORA is a design-led frontend foundation for salon software — calm, capable and quietly refined."
      points={[
        'Founded on the daily realities of salon teams',
        'Premium editorial design language',
        'Component-driven and scalable architecture',
        'Accessible, responsive interaction patterns',
        'A clear path from public site to dashboard',
        'Ready for product content and integrations',
      ]}
      highlight="Built with restraint and intention"
      note="No backend is connected in this phase; the structure is prepared for the next stage."
    />
  )
}
