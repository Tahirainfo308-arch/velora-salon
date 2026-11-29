import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from '@/lib/router'
import {
  BadgeCheck,
  CalendarDays,
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  Trash2,
  Users,
  Wallet,
} from '@/components/common/Icon'
import {
  Avatar,
  Button,
  Card,
  Dropdown,
  EmptyState,
  Input,
  Modal,
  Select,
  Table,
} from '@/components/common'
import { AdminPageHeader, FilterSelect, Pagination, StatusBadge } from '@/components/admin/AdminUi'
import { adminClients, adminServices } from '@/data/admin'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { formatCurrency, formatDate, truncate } from '@/utils/formatters'
import { cn } from '@/utils/cn'

const STORAGE_KEY = 'velora-admin-clients'
const PAGE_SIZE = 5
const FORM_ID = 'admin-client-form'
const STATUSES = ['Active', 'New', 'Inactive']

const statusOptions = STATUSES.map((status) => ({ value: status, label: status }))

const sortOptions = [
  { value: 'spend-desc', label: 'Highest spend' },
  { value: 'spend-asc', label: 'Lowest spend' },
  { value: 'visits-desc', label: 'Most visits' },
  { value: 'visits-asc', label: 'Fewest visits' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'joined', label: 'Recently joined' },
]

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  favoriteService: '',
  totalSpent: '0',
  visits: '0',
  joined: '',
  status: 'Active',
  notes: '',
}

function pad(value) {
  return String(value).padStart(2, '0')
}

function todayISO() {
  const date = new Date()
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function displayDate(value) {
  return formatDate(value ? `${value}T12:00:00` : '')
}

function nextClientId(clients) {
  const highest = clients.reduce((current, client) => {
    const match = /^CL-(\d+)$/.exec(client.id || '')
    return match ? Math.max(current, Number(match[1])) : current
  }, 0)
  return `CL-${highest + 1}`
}

function validateClient(form, clients, editing) {
  const errors = {}
  const name = form.name.trim()
  const email = form.email.trim()
  const spend = Number(form.totalSpent)
  const visits = Number(form.visits)

  if (!name) errors.name = 'Enter the client name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.'
  } else if (
    clients.some(
      (client) =>
        client.id !== editing?.id && client.email.toLowerCase() === email.toLowerCase(),
    )
  ) {
    errors.email = 'Another client already uses this email.'
  }
  if (!form.phone.trim()) errors.phone = 'Enter a phone number.'
  if (!form.favoriteService) errors.favoriteService = 'Choose a service.'
  if (form.totalSpent === '' || Number.isNaN(spend) || spend < 0) {
    errors.totalSpent = 'Enter a valid amount.'
  }
  if (form.visits === '' || !Number.isInteger(visits) || visits < 0) {
    errors.visits = 'Enter a whole number.'
  }
  if (!form.joined) errors.joined = 'Choose a join date.'
  if (!STATUSES.includes(form.status)) errors.status = 'Choose a status.'
  return errors
}

function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded bg-charcoal/10', className)} />
}

function StatCard({ label, value, hint, icon: Icon }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-charcoal/45">{label}</p>
          <p className="mt-3 font-display text-3xl text-charcoal">{value}</p>
          {hint && <p className="mt-2 text-xs text-charcoal/45">{hint}</p>}
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose/60 text-burgundy">
          <Icon className="h-4 w-4" />
        </span>
      </div>
    </Card>
  )
}

export default function ClientsPage() {
  const navigate = useNavigate()
  const [clients, setClients] = useLocalStorage(STORAGE_KEY, adminClients)
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState('spend-desc')
  const [page, setPage] = useState(1)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [deleteId, setDeleteId] = useState(null)

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 450)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    setPage(1)
  }, [query, statusFilter, sortBy])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return clients
      .filter((client) => {
        const matchesQuery =
          !needle ||
          [client.name, client.email, client.phone, client.favoriteService, client.id].some(
            (value) => String(value).toLowerCase().includes(needle),
          )
        return matchesQuery && (statusFilter === 'all' || client.status === statusFilter)
      })
      .sort((a, b) => {
        if (sortBy === 'spend-desc') return b.totalSpent - a.totalSpent
        if (sortBy === 'spend-asc') return a.totalSpent - b.totalSpent
        if (sortBy === 'visits-desc') return b.visits - a.visits
        if (sortBy === 'visits-asc') return a.visits - b.visits
        if (sortBy === 'joined') return String(b.joined).localeCompare(String(a.joined))
        return a.name.localeCompare(b.name)
      })
  }, [clients, query, statusFilter, sortBy])

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE)

  useEffect(() => {
    if (page > pageCount && pageCount > 0) setPage(pageCount)
  }, [page, pageCount])

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const clientToDelete = clients.find((client) => client.id === deleteId)
  const hasFilters = Boolean(query || statusFilter !== 'all' || sortBy !== 'spend-desc')

  const serviceOptions = useMemo(() => {
    const names = adminServices.map((service) => service.name)
    if (form.favoriteService && !names.includes(form.favoriteService)) {
      names.unshift(form.favoriteService)
    }
    return names.map((name) => ({ value: name, label: name }))
  }, [form.favoriteService])

  const stats = [
    {
      label: 'Total clients',
      value: clients.length,
      hint: 'In the studio directory',
      icon: Users,
    },
    {
      label: 'Active clients',
      value: clients.filter((client) => client.status === 'Active').length,
      hint: 'Currently visiting',
      icon: BadgeCheck,
    },
    {
      label: 'Lifetime value',
      value: formatCurrency(clients.reduce((total, client) => total + (client.totalSpent || 0), 0)),
      hint: 'Across all clients',
      icon: Wallet,
    },
    {
      label: 'Average visits',
      value: clients.length
        ? Math.round(clients.reduce((total, client) => total + (client.visits || 0), 0) / clients.length)
        : 0,
      hint: 'Per client',
      icon: CalendarDays,
    },
  ]

  const clearFilters = () => {
    setQuery('')
    setStatusFilter('all')
    setSortBy('spend-desc')
  }

  const openCreate = () => {
    setEditing(null)
    setForm({ ...emptyForm, joined: todayISO() })
    setErrors({})
    setFormOpen(true)
  }

  const openEdit = (client) => {
    setEditing(client)
    setForm({
      name: client.name,
      email: client.email,
      phone: client.phone,
      favoriteService: client.favoriteService || '',
      totalSpent: String(client.totalSpent || 0),
      visits: String(client.visits || 0),
      joined: client.joined || '',
      status: client.status,
      notes: client.notes || '',
    })
    setErrors({})
    setFormOpen(true)
  }

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const saveClient = (event) => {
    event.preventDefault()
    const nextErrors = validateClient(form, clients, editing)
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    const record = {
      ...editing,
      id: editing?.id || nextClientId(clients),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      favoriteService: form.favoriteService,
      totalSpent: Number(form.totalSpent),
      visits: Number(form.visits),
      joined: form.joined,
      status: form.status,
      notes: form.notes.trim(),
    }

    setClients((current) =>
      editing
        ? current.map((client) => (client.id === editing.id ? { ...client, ...record } : client))
        : [record, ...current],
    )
    setFormOpen(false)
    setEditing(null)
    setErrors({})
  }

  const deleteClient = () => {
    if (!deleteId) return
    setClients((current) => current.filter((client) => client.id !== deleteId))
    setDeleteId(null)
  }

  const columns = [
    {
      header: 'Client',
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div className="min-w-0">
            <p className="font-medium text-charcoal">{row.name}</p>
            <p className="mt-0.5 text-xs text-charcoal/45">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Total spending',
      render: (row) => (
        <span className="font-medium text-charcoal">{formatCurrency(row.totalSpent)}</span>
      ),
    },
    {
      header: 'Visits',
      render: (row) => <span className="text-charcoal">{row.visits}</span>,
    },
    {
      header: 'Favorite service',
      render: (row) => (
        <div className="max-w-[190px]">
          <p className="truncate text-charcoal">{row.favoriteService}</p>
          <p className="mt-0.5 text-xs text-charcoal/45">Joined {displayDate(row.joined)}</p>
        </div>
      ),
    },
    {
      header: 'Notes',
      className: 'max-w-[240px]',
      render: (row) => (
        <p className="max-w-[220px] truncate text-xs text-charcoal/55">
          {row.notes ? truncate(row.notes, 44) : 'No notes yet'}
        </p>
      ),
    },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    {
      header: '',
      render: (row) => (
        <div onClick={(event) => event.stopPropagation()}>
          <Dropdown
            label={`Actions for ${row.name}`}
            className="[&>button]:h-8 [&>button]:px-2"
            trigger={
              <>
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">Actions</span>
              </>
            }
            items={[
              { label: 'View profile', icon: Eye, onClick: () => navigate(`/admin/clients/${row.id}`) },
              { label: 'Edit client', icon: Pencil, onClick: () => openEdit(row) },
              { divider: true, label: '' },
              { label: 'Delete client', icon: Trash2, onClick: () => setDeleteId(row.id) },
            ]}
          />
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Admin / Clients"
        title="Clients"
        description="Manage client profiles, visit history and preferences in one place."
        actions={
          <Button leftIcon={Plus} onClick={openCreate}>
            Add client
          </Button>
        }
      />

      {loading ? (
        <div className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <Card key={item} className="space-y-4 p-5">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-9 w-20" />
                <Skeleton className="h-3 w-32" />
              </Card>
            ))}
          </div>
          <Card className="space-y-5 p-6">
            <Skeleton className="h-5 w-48" />
            {[0, 1, 2, 3, 4].map((item) => (
              <Skeleton key={item} className="h-12 w-full" />
            ))}
          </Card>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>

          <Card className="overflow-hidden">
            <div className="flex flex-col gap-4 border-b border-charcoal/10 p-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <Input
                  aria-label="Search clients"
                  placeholder="Search name, email, service or ID…"
                  leftIcon={Search}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="h-10 w-full py-0 text-xs sm:w-72"
                  containerClassName="w-full sm:w-auto"
                />
                <span className="inline-flex items-center gap-2 text-xs text-charcoal/45">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  {filtered.length} result{filtered.length === 1 ? '' : 's'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <FilterSelect
                  label="Status"
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={[{ value: 'all', label: 'All statuses' }, ...statusOptions]}
                  className="w-[145px]"
                />
                <FilterSelect
                  label="Sort by"
                  value={sortBy}
                  onChange={setSortBy}
                  options={sortOptions}
                  className="w-[165px]"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  disabled={!hasFilters}
                >
                  Clear filters
                </Button>
              </div>
            </div>

            {filtered.length ? (
              <>
                <Table
                  columns={columns}
                  data={paginated}
                  onRowClick={(row) => navigate(`/admin/clients/${row.id}`)}
                  dense
                />
                <Pagination
                  page={page}
                  pageCount={pageCount}
                  total={filtered.length}
                  pageSize={PAGE_SIZE}
                  onChange={setPage}
                />
              </>
            ) : (
              <div className="p-5">
                <EmptyState
                  icon={Users}
                  title="No clients found"
                  description="Try another search or clear the filters to see the full directory."
                  action={
                    hasFilters ? (
                      <Button variant="outline" onClick={clearFilters}>
                        Clear filters
                      </Button>
                    ) : (
                      <Button variant="outline" leftIcon={Plus} onClick={openCreate}>
                        Add client
                      </Button>
                    )
                  }
                />
              </div>
            )}
          </Card>
        </>
      )}

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? 'Edit client' : 'New client'}
        description={
          editing
            ? `Update the record for ${editing.name}.`
            : 'Add a client to the studio directory.'
        }
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form={FORM_ID}>
              {editing ? 'Save changes' : 'Add client'}
            </Button>
          </>
        }
      >
        <form id={FORM_ID} onSubmit={saveClient} noValidate className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Full name"
            value={form.name}
            onChange={(event) => updateForm('name', event.target.value)}
            error={errors.name}
            placeholder="e.g. Amelia Hart"
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(event) => updateForm('email', event.target.value)}
            error={errors.email}
            placeholder="name@example.com"
          />
          <Input
            label="Phone"
            value={form.phone}
            onChange={(event) => updateForm('phone', event.target.value)}
            error={errors.phone}
            placeholder="+1 (310) 555 0100"
          />
          <Select
            label="Favorite service"
            options={serviceOptions}
            placeholder="Choose a service"
            value={form.favoriteService}
            onChange={(event) => updateForm('favoriteService', event.target.value)}
            error={errors.favoriteService}
          />
          <Input
            label="Lifetime spending"
            type="number"
            min="0"
            step="1"
            value={form.totalSpent}
            onChange={(event) => updateForm('totalSpent', event.target.value)}
            error={errors.totalSpent}
          />
          <Input
            label="Visits"
            type="number"
            min="0"
            step="1"
            value={form.visits}
            onChange={(event) => updateForm('visits', event.target.value)}
            error={errors.visits}
          />
          <Input
            label="Joined"
            type="date"
            value={form.joined}
            onChange={(event) => updateForm('joined', event.target.value)}
            error={errors.joined}
          />
          <Select
            label="Status"
            options={statusOptions}
            value={form.status}
            onChange={(event) => updateForm('status', event.target.value)}
            error={errors.status}
          />
          <div className="sm:col-span-2">
            <label htmlFor="client-notes" className="field-label">
              Notes
            </label>
            <textarea
              id="client-notes"
              rows={4}
              value={form.notes}
              onChange={(event) => updateForm('notes', event.target.value)}
              placeholder="Preferences, allergies or anything the team should remember."
              className="field-control resize-none"
            />
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(clientToDelete)}
        onClose={() => setDeleteId(null)}
        title="Delete client?"
        description="This removes the client from your workspace."
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Keep client
            </Button>
            <Button onClick={deleteClient}>Delete client</Button>
          </>
        }
      >
        {clientToDelete && (
          <div className="flex items-center gap-3 rounded-card border border-charcoal/10 bg-ivory/60 p-4">
            <Avatar name={clientToDelete.name} size="md" />
            <div className="min-w-0">
              <p className="font-medium text-charcoal">{clientToDelete.name}</p>
              <p className="mt-1 truncate text-xs text-charcoal/50">
                {clientToDelete.id} · {clientToDelete.email}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
