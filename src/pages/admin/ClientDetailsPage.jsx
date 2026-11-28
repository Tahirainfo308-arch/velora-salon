import { useParams } from 'react-router-dom'
import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function ClientDetailsPage() {
  const { id } = useParams()

  return (
    <PagePlaceholder
      eyebrow="Admin / Clients"
      title="Client details"
      description={`A complete view of client ${id || 'C-1042'} — profile, preferences and visit history.`}
      points={[
        'Contact details and client notes',
        'Appointment history and upcoming visits',
        'Service preferences and product choices',
        'Payments, balances and loyalty status',
        'Quick actions for messaging and booking',
      ]}
      highlight="Every detail in one place"
      note="The route uses a dynamic client id and shares the admin shell and design tokens."
    />
  )
}
