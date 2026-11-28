import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function ExpensesPage() {
  return (
    <PagePlaceholder
      eyebrow="Admin / Business"
      title="Expenses"
      description="Track the everyday costs behind a beautifully run salon."
      points={[
        'Expense categories and vendors',
        'Receipt attachments and notes',
        'Recurring monthly commitments',
        'Approval and payment status',
        'Cost trends over time',
      ]}
      highlight="Every cost, accounted for"
      note="Badge, select and table primitives can be composed into full expense workflows."
    />
  )
}
