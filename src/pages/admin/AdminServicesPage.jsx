import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function AdminServicesPage() {
  return (
    <PagePlaceholder
      eyebrow="Admin / Business"
      title="Services"
      description="Your service catalogue — the foundation of pricing, scheduling and the customer booking flow."
      points={[
        'Service categories and descriptions',
        'Pricing, duration and buffers',
        'Staff eligibility per service',
        'Online booking visibility',
        'Performance by service',
      ]}
      highlight="A catalogue that stays in sync"
      note="This admin screen mirrors the public service catalogue and booking selection steps."
    />
  )
}
