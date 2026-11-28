import { useParams } from 'react-router-dom'
import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function StaffDetailsPage() {
  const { id } = useParams()

  return (
    <PagePlaceholder
      eyebrow="Admin / Staff"
      title="Staff details"
      description={`Profile and performance for team member ${id || 'maya-chen'}.`}
      points={[
        'Role, specialties and service list',
        'Weekly schedule and availability',
        'Bookings, revenue and client rating',
        'Commission and target overview',
        'Profile actions and permissions',
      ]}
      highlight="Individual brilliance, clearly seen"
      note="Dynamic routing keeps the foundation ready for real staff data."
    />
  )
}
