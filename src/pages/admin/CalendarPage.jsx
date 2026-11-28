import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function CalendarPage() {
  return (
    <PagePlaceholder
      eyebrow="Admin / Workspace"
      title="Calendar"
      description="A spacious visual view of availability, recurring rituals and team schedules."
      points={[
        'Monthly calendar grid',
        'Per-staff availability layers',
        'Drag-friendly appointment slots',
        'Colour coding by service category',
        'Quick-create appointment action',
      ]}
      highlight="Time, beautifully organized"
      note="This screen uses the same routing and layout shell as the rest of the dashboard."
    />
  )
}
