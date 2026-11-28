import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function SettingsPage() {
  return (
    <PagePlaceholder
      eyebrow="Admin / Preferences"
      title="Settings"
      description="The preferences and policies that shape how your workspace behaves."
      points={[
        'Salon profile and contact details',
        'Business hours and booking rules',
        'Team roles and permissions',
        'Notification and reminder settings',
        'Branding for the customer booking page',
      ]}
      highlight="Tailored to your salon"
      note="Inputs, selects, modals and dropdowns are ready for settings forms."
    />
  )
}
