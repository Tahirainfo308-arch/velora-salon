import PagePlaceholder from '@/components/common/PagePlaceholder'

export default function PaymentsPage() {
  return (
    <PagePlaceholder
      eyebrow="Admin / Business"
      title="Payments"
      description="A clear record of transactions, methods and reconciliation."
      points={[
        'Transaction history and receipts',
        'Payment methods and deposits',
        'Refunds and adjustments',
        'Daily settlement summary',
        'Export-ready table structure',
      ]}
      highlight="Money matters, made clear"
      note="Currency and date formatting utilities are ready for financial data."
    />
  )
}
