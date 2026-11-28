import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function FeaturesPage() {
  return (
    <PagePlaceholder
      eyebrow="Platform"
      title="A complete salon operating system"
      description="Every operational surface your team needs, composed into one consistent and elegant experience."
      points={[
        'Unified appointment book and calendar',
        'Client profiles with visit history and preferences',
        'Staff schedules, roles and performance views',
        'Service catalogue with pricing and duration',
        'Payments, expenses and financial reporting',
        'Customer booking journey across five steps',
      ]}
      highlight="Designed as one connected whole"
      note="Shared layouts, navigation patterns and UI primitives keep every screen coherent."
    />
  )
}
