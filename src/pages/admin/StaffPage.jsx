import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function StaffPage() {
  return (
    <PagePlaceholder
      eyebrow="Admin / Business"
      title="Staff"
      description="Your team, their schedules and the work they do beautifully."
      points={[
        'Team directory with roles and specialties',
        'Availability and time-off management',
        'Individual performance snapshots',
        'Service and commission assignments',
        'Detail routes for every team member',
      ]}
      highlight="Your team, in harmony"
      note="Staff records follow the same detail-page pattern as client profiles."
    />
  )
}
