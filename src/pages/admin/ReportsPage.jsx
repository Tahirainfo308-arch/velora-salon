import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function ReportsPage() {
  return (
    <PagePlaceholder
      eyebrow="Admin / Business"
      title="Reports & analytics"
      description="Understand the patterns behind revenue, bookings and client loyalty."
      points={[
        'Revenue and target trends',
        'Service mix and staff performance',
        'Client retention and revisit rates',
        'Expense and margin reporting',
        'Date-range and export controls',
      ]}
      highlight="Insight without the noise"
      note="Recharts is configured and already used in the dashboard overview."
    />
  )
}
