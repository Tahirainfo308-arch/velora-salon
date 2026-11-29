import { useEffect, useMemo, useState } from 'react'
import { Plus, Receipt, Search, SlidersHorizontal, Trash2, Wallet } from '@/components/common/Icon'
import { Button, Card, EmptyState, Input, LoadingState, Modal, Select, Table } from '@/components/common'
import { AdminPageHeader, FilterSelect, StatusBadge } from '@/components/admin/AdminUi'
import { adminExpenses } from '@/data/admin'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { cn } from '@/utils/cn'

const STORAGE_KEY = 'velora-admin-expenses'
const FORM_ID = 'admin-expense-form'
const CATEGORIES = ['Supplies', 'Utilities', 'Marketing', 'Maintenance', 'Training', 'Other']
const STATUSES = ['Approved', 'Pending']
const emptyForm = { title: '', category: '', vendor: '', amount: '', date: '', status: 'Pending' }

function nextId(items) {
  const max = items.reduce((current, item) => {
    const match = /^EXP-(\d+)$/.exec(item.id || '')
    return match ? Math.max(current, Number(match[1])) : current
  }, 600)
  return `EXP-${max + 1}`
}

function validate(form) {
  const errors = {}
  if (!form.title.trim()) errors.title = 'Title is required.'
  if (!form.category) errors.category = 'Select a category.'
  if (!form.vendor.trim()) errors.vendor = 'Vendor is required.'
  if (!String(form.amount).trim()) errors.amount = 'Amount is required.'
  else if (Number.isNaN(Number(form.amount)) || Number(form.amount) <= 0) errors.amount = 'Enter a valid amount.'
  if (!form.date) errors.date = 'Date is required.'
  if (!form.status) errors.status = 'Select a status.'
  return errors
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useLocalStorage(STORAGE_KEY, adminExpenses)
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [deleteId, setDeleteId] = useState(null)

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 450)
    return () => window.clearTimeout(timeout)
  }, [])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return expenses.filter((expense) => {
      const matchesQuery =
        !needle ||
        [expense.title, expense.vendor, expense.category].some((value) => String(value).toLowerCase().includes(needle))
      return matchesQuery && (category === 'all' || expense.category === category)
    })
  }, [expenses, query, category])

  const thisMonth = new Date().toISOString().slice(0, 7)
  const summary = useMemo(() => {
    const total = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0)
    const monthTotal = expenses
      .filter((item) => String(item.date).startsWith(thisMonth))
      .reduce((sum, item) => sum + Number(item.amount || 0), 0)
    const pending = expenses
      .filter((item) => item.status === 'Pending')
      .reduce((sum, item) => sum + Number(item.amount || 0), 0)
    const byCategory = expenses.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + Number(item.amount || 0)
      return acc
    }, {})
    const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]?.[0] || '—'
    return { total, monthTotal, pending, topCategory }
  }, [expenses, thisMonth])

  const deleting = expenses.find((item) => item.id === deleteId)

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const saveExpense = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }
    setExpenses((current) => [
      {
        id: nextId(current),
        title: form.title.trim(),
        category: form.category,
        vendor: form.vendor.trim(),
        amount: Number(form.amount),
        date: form.date,
        status: form.status,
      },
      ...current,
    ])
    setForm(emptyForm)
    setErrors({})
    setFormOpen(false)
  }

  const confirmDelete = () => {
    if (!deleteId) return
    setExpenses((current) => current.filter((item) => item.id !== deleteId))
    setDeleteId(null)
  }

  const cards = [
    { label: 'Total expenses', value: formatCurrency(summary.total), icon: Wallet },
    { label: 'This month', value: formatCurrency(summary.monthTotal), icon: Receipt },
    { label: 'Pending', value: formatCurrency(summary.pending), icon: SlidersHorizontal },
    { label: 'Top category', value: summary.topCategory, icon: Receipt },
  ]

  const columns = [
    {
      header: 'Expense',
      render: (row) => (
        <div>
          <p className="font-medium text-charcoal">{row.title}</p>
          <p className="mt-0.5 text-xs text-charcoal/45">{row.vendor}</p>
        </div>
      ),
    },
    { header: 'Category', accessor: 'category' },
    { header: 'Amount', render: (row) => <span className="font-medium text-charcoal">{formatCurrency(row.amount)}</span> },
    { header: 'Date', render: (row) => formatDate(row.date) },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    {
      header: '',
      render: (row) => (
        <div className="flex justify-end">
          <Button variant="ghost" size="sm" onClick={() => setDeleteId(row.id)} aria-label={`Delete ${row.title}`}>
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Admin / Expenses"
        title="Expenses"
        description="Monitor operating costs and keep your salon finances clear and controlled."
        actions={<Button leftIcon={Plus} onClick={() => { setForm(emptyForm); setErrors({}); setFormOpen(true) }}>Add expense</Button>}
      />

      {loading ? (
        <Card className="p-6">
          <LoadingState label="Loading expenses" className="min-h-[320px] border-0 bg-transparent" />
        </Card>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => {
              const Icon = card.icon
              return (
                <Card key={card.label} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-charcoal/45">{card.label}</p>
                      <p className="mt-3 font-display text-3xl text-charcoal">{card.value}</p>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose/60 text-burgundy">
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
                  aria-label="Search expenses"
                  placeholder="Search title, vendor, category"
                  leftIcon={Search}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="h-10 w-full py-0 text-xs sm:w-72"
                  containerClassName="w-full sm:w-auto"
                />
                <span className="text-xs text-charcoal/45">{filtered.length} expense{filtered.length === 1 ? '' : 's'}</span>
              </div>
              <FilterSelect
                label="Category filter"
                value={category}
                onChange={setCategory}
                options={[{ value: 'all', label: 'All categories' }, ...CATEGORIES.map((item) => ({ value: item, label: item }))]}
                className="w-full sm:w-44"
              />
            </div>

            {filtered.length ? (
              <Table columns={columns} data={filtered} />
            ) : (
              <div className="p-5">
                <EmptyState
                  icon={Receipt}
                  title="No expenses found"
                  description="Add a new expense or clear the current filters."
                  action={<Button variant="outline" onClick={() => { setQuery(''); setCategory('all') }}>Clear filters</Button>}
                />
              </div>
            )}
          </Card>
        </>
      )}

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title="Add expense"
        description="Record a new operating expense for the salon."
        footer={
          <>
            <Button variant="outline" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button type="submit" form={FORM_ID}>Add expense</Button>
          </>
        }
      >
        <form id={FORM_ID} onSubmit={saveExpense} noValidate className="grid gap-5 sm:grid-cols-2">
          <Input label="Title" value={form.title} onChange={(event) => updateForm('title', event.target.value)} error={errors.title} placeholder="Monthly product restock" containerClassName="sm:col-span-2" />
          <Select label="Category" value={form.category} onChange={(event) => updateForm('category', event.target.value)} options={CATEGORIES.map((item) => ({ value: item, label: item }))} placeholder="Select category" error={errors.category} />
          <Select label="Status" value={form.status} onChange={(event) => updateForm('status', event.target.value)} options={STATUSES.map((item) => ({ value: item, label: item }))} error={errors.status} />
          <Input label="Vendor" value={form.vendor} onChange={(event) => updateForm('vendor', event.target.value)} error={errors.vendor} placeholder="Beauty Supply Co." />
          <Input label="Amount" type="number" min="0" step="1" value={form.amount} onChange={(event) => updateForm('amount', event.target.value)} error={errors.amount} placeholder="640" />
          <Input label="Date" type="date" value={form.date} onChange={(event) => updateForm('date', event.target.value)} error={errors.date} containerClassName="sm:col-span-2" />
        </form>
      </Modal>

      <Modal
        open={Boolean(deleting)}
        onClose={() => setDeleteId(null)}
        title="Delete expense?"
        description="This removes the expense from your workspace records."
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Keep expense</Button>
            <Button onClick={confirmDelete}>Delete expense</Button>
          </>
        }
      >
        {deleting && (
          <div className={cn('rounded-control border border-charcoal/10 bg-ivory/60 p-4')}>
            <p className="font-medium text-charcoal">{deleting.title}</p>
            <p className="mt-1 text-sm text-charcoal/55">{deleting.vendor} · {formatCurrency(deleting.amount)}</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
