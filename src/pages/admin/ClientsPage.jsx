import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function ClientsPage() {
  return (
    <PagePlaceholder
      eyebrow="Admin / Workspace"
      title="Clients"
      description="A refined directory of the people who make your salon possible."
      points={[
        'Searchable client directory',
        'Visit history and lifetime value',
        'Notes, preferences and allergies',
        'Segments and returning-client insights',
        'Direct links to client detail screens',
      ]}
      highlight="Relationships, remembered"
      note="Avatar, table and badge components are prepared for dense client records."
    />
  )
}
