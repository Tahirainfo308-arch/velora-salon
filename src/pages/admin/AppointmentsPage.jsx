import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function AppointmentsPage() {
  return (
    <PagePlaceholder
      eyebrow="Admin / Workspace"
      title="Appointments"
      description="The central book for every client visit, service and team member."
      points={[
        'Day, week and month appointment views',
        'Status management and check-in flow',
        'Conflict detection and waitlist handling',
        'Client and staff filters',
        'Reminder and notification settings',
      ]}
      highlight="A calm, controllable daily book"
      note="The shared table, badge and dropdown primitives are ready for appointment data."
    />
  )
}
