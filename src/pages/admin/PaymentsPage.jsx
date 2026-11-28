import { useEffect, useMemo, useState } from 'react'
import { CreditCard, Eye, Printer, Receipt, Search, SlidersHorizontal, Wallet } from 'lucide-react'
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  LoadingState,
  Modal,
  Select,
  Table,
} from '@/components/common'
import { AdminPageHeader, FilterSelect, Pagination, StatusBadge } from '@/components/admin/AdminUi'
import { adminPayments } from '@/data/admin'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { downloadCsv } from '@/utils/csv'
import { formatCurrency, formatDate } from '@/utils/formatters'

const STORAGE_KEY = 'velora-admin-payments'
const PAGE_SIZE = 6
const STATUS_OPTIONS = ['Paid', 'Pending', 'Refunded']
const METHOD_OPTIONS = ['Visa •• 4242', 'Mastercard •• 8841', 'Apple Pay', 'Visa •• 1198', 'Amex •• 1007', 'Cash']

export default function PaymentsPage() {
  const [payments, setPayments] = useLocalStorage(STORAGE_KEY, adminPayments)
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [method, setMethod] = useState('all')
  const [page, setPage] = useState(1)
  const [invoice, setInvoice] = useState(null)

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 450)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    setPage(1)
  }, [query, status, method])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return payments.filter((payment) => {
      const matchesQuery =
        !needle ||
        [payment.invoice, payment.client, payment.service, payment.method].some((value) =>
          String(value).toLowerCase().includes(needle),
        )
      return (
        matchesQuery &&
        (status === 'all' || payment.status === status) &&
        (method === 'all' || payment.method === method)
      )
    })
  }, [payments, query, status, method])

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE)
  useEffect(() => {
    if (page > pageCount && pageCount > 0) setPage(pageCount)
  }, [page, pageCount])
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const totals = useMemo(() => {
    const sum = (value) =>
      payments.filter((payment) => payment.status === value).reduce((total, payment) => total + Number(payment.amount || 0), 0)
    return { paid: sum('Paid'), pending: sum('Pending'), refunded: sum('Refunded') }
  }, [payments])

  const summaryCards = [
    { label: 'Paid total', value: formatCurrency(totals.paid), icon: Wallet, tone: 'text-green-700 bg-green-50' },
    { label: 'Pending total', value: formatCurrency(totals.pending), icon: Receipt, tone: 'text-amber-700 bg-amber-50' },
    { label: 'Refunded total', value: formatCurrency(totals.refunded), icon: CreditCard, tone: 'text-charcoal/70 bg-charcoal/5' },
  ]

  const updateStatus = (id, nextStatus) => {
    setPayments((current) => current.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)))
  }

  const columns = [
    { header: 'Invoice', render: (row) => <span className="font-medium text-charcoal">{row.invoice}</span> },
    {
      header: 'Client',
      render: (row) => (
        <div>
          <p className="text-charcoal">{row.client}</p>
          <p className="mt-0.5 text-xs text-charcoal/45">{row.service}</p>
        </div>
      ),
    },
    { header: 'Method', render: (row) => <span className="text-charcoal/65">{row.method}</span> },
    {
      header: 'Status',
      render: (row) => (
        <div onClick={(event) => event.stopPropagation()}>
          <select
            aria-label={`Status for ${row.invoice}`}
            value={row.status}
            onChange={(event) => updateStatus(row.id, event.target.value)}
            className="field-control h-9 w-[130px] py-0 text-xs"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      ),
    },
    { header: 'Amount', render: (row) => <span className="font-medium text-charcoal">{formatCurrency(row.amount)}</span> },
    { header: 'Date', render: (row) => formatDate(row.date) },
    {
      header: '',
      render: (row) => (
        <div className="flex justify-end" onClick={(event) => event.stopPropagation()}>
          <Button variant="ghost" size="sm" onClick={() => setInvoice(row)} leftIcon={Eye}>
            View
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Admin / Payments"
        title="Payments"
        description="Track invoices, payment methods and transaction status across the salon."
        actions={
          <Button
            variant="outline"
            leftIcon={Receipt}
            onClick={() =>
              downloadCsv(
                filtered.map((item) => ({
                  Invoice: item.invoice,
                  Client: item.client,
                  Service: item.service,
                  Method: item.method,
                  Status: item.status,
                  Amount: item.amount,
                  Date: item.date,
                })),
                'velora-payments.csv',
              )
            }
          >
            Export CSV
          </Button>
        }
      />

      {loading ? (
        <Card className="p-6">
          <LoadingState label="Loading payments" className="min-h-[320px] border-0 bg-transparent" />
        </Card>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            {summaryCards.map((card) => {
              const Icon = card.icon
              return (
                <Card key={card.label} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-charcoal/45">{card.label}</p>
                      <p className="mt-3 font-display text-3xl text-charcoal">{card.value}</p>
                    </div>
                    <span className={`flex h-10 w-10 items-center justify-center rounded-full ${card.tone}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                </Card>
              )
            })}
          </div>

          <Card className="overflow-hidden">
            <div className="flex flex-col gap-4 border-b border-charcoal/10 p-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <Input
                  aria-label="Search payments"
                  placeholder="Search invoice, client, service"
                  leftIcon={Search}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="h-10 w-full py-0 text-xs sm:w-72"
                  containerClassName="w-full sm:w-auto"
                />
                <span className="inline-flex items-center gap-2 text-xs text-charcoal/45">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  {filtered.length} transaction{filtered.length === 1 ? '' : 's'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <FilterSelect
                  label="Status filter"
                  value={status}
                  onChange={setStatus}
                  options={[{ value: 'all', label: 'All statuses' }, ...STATUS_OPTIONS.map((item) => ({ value: item, label: item }))]}
                  className="w-[150px]"
                />
                <FilterSelect
                  label="Method filter"
                  value={method}
                  onChange={setMethod}
                  options={[{ value: 'all', label: 'All methods' }, ...METHOD_OPTIONS.map((item) => ({ value: item, label: item }))]}
                  className="w-[180px]"
                />
              </div>
            </div>

            {filtered.length ? (
              <>
                <Table columns={columns} data={paginated} />
                <Pagination page={page} pageCount={pageCount} total={filtered.length} pageSize={PAGE_SIZE} onChange={setPage} />
              </>
            ) : (
              <div className="p-5">
                <EmptyState
                  icon={Receipt}
                  title="No transactions found"
                  description="Adjust your search or filters to see more payment records."
                  action={<Button variant="outline" onClick={() => { setQuery(''); setStatus('all'); setMethod('all') }}>Clear filters</Button>}
                />
              </div>
            )}
          </Card>
        </>
      )}

      <Modal
        open={Boolean(invoice)}
        onClose={() => setInvoice(null)}
        title={invoice ? `Invoice ${invoice.invoice}` : 'Invoice'}
        description="Preview invoice details. This is a frontend demo view."
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setInvoice(null)}>Close</Button>
            <Button leftIcon={Printer} onClick={() => window.print()}>Print / Save</Button>
          </>
        }
      >
        {invoice && (
          <div className="space-y-6 rounded-card border border-charcoal/10 bg-ivory/30 p-6">
            <div className="flex flex-col gap-4 border-b border-charcoal/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="eyebrow">VELORA Maison</p>
                <h3 className="mt-2 font-display text-2xl text-charcoal">{invoice.invoice}</h3>
                <p className="mt-2 text-sm text-charcoal/55">9401 Wilshire Boulevard, Beverly Hills, CA 90212</p>
              </div>
              <div className="text-sm sm:text-right">
                <StatusBadge status={invoice.status} />
                <p className="mt-3 text-charcoal/55">Issued {formatDate(invoice.date)}</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-control border border-charcoal/10 bg-white p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal/45">Billed to</p>
                <p className="mt-2 font-medium text-charcoal">{invoice.client}</p>
                <p className="mt-1 text-sm text-charcoal/55">{invoice.service}</p>
              </div>
              <div className="rounded-control border border-charcoal/10 bg-white p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal/45">Payment method</p>
                <p className="mt-2 font-medium text-charcoal">{invoice.method}</p>
                <p className="mt-1 text-sm text-charcoal/55">Transaction {invoice.id}</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-control border border-charcoal/10 bg-white">
              <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-charcoal/10 bg-ivory/60 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal/45">
                <span>Description</span><span>Amount</span>
              </div>
              <div className="grid grid-cols-[1fr_auto] gap-4 px-4 py-4 text-sm">
                <div>
                  <p className="font-medium text-charcoal">{invoice.service}</p>
                  <p className="mt-1 text-charcoal/50">Salon service rendered on {formatDate(invoice.date)}</p>
                </div>
                <span className="font-medium text-charcoal">{formatCurrency(invoice.amount)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-charcoal/10 px-4 py-4">
                <span className="text-sm text-charcoal/55">Total</span>
                <span className="font-display text-2xl text-burgundy">{formatCurrency(invoice.amount)}</span>
              </div>
            </div>
            <p className="text-xs text-charcoal/45">Demo note: This is a frontend invoice preview. No real payment was processed.</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
