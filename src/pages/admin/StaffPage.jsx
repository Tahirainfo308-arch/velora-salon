import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BadgeCheck,
  Clock3,
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
  Trash2,
  Users,
  Wallet,
} from 'lucide-react'
import {
  Avatar,
  Badge,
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
import { adminStaff } from '@/data/admin'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { formatCurrency } from '@/utils/formatters'
import { cn } from '@/utils/cn'

const STORAGE_KEY = 'velora-admin-staff'
const PAGE_SIZE = 5
const FORM_ID = 'admin-staff-form'
const STATUSES = ['Active', 'On leave', 'Inactive']

const statusOptions = STATUSES.map((status) => ({ value: status, label: status }))

const emptyForm = {
  name: '',
  role: '',
  email: '',
  phone: '',
  commission: '25',
  rating: '4.8',
  bookings: '0',
  revenue: '0',
  hours: '',
  specialties: '',
  status: 'Active',
}

function validateStaff(form, staff, editing) {
  const errors = {}
  const email = form.email.trim()
  const commission = Number(form.commission)
  const rating = Number(form.rating)
  const bookings = Number(form.bookings)
  const revenue = Number(form.revenue)
  const specialties = form.specialties
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

  if (!form.name.trim()) errors.name = 'Enter the staff name.'
  if (!form.role.trim()) errors.role = 'Enter a role.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.'
  } else if (
    staff.some(
      (member) => member.id !== editing?.id && member.email.toLowerCase() === email.toLowerCase(),
    )
  ) {
    errors.email = 'Another team member already uses this email.'
  }
  if (!form.phone.trim()) errors.phone = 'Enter a phone number.'
  if (
    form.commission === '' ||
    Number.isNaN(commission) ||
    commission < 0 ||
    commission > 100
  ) {
    errors.commission = 'Enter a value between 0 and 100.'
  }
  if (form.rating === '' || Number.isNaN(rating) || rating < 0 || rating > 5) {
    errors.rating = 'Enter a rating between 0 and 5.'
  }
  if (form.bookings === '' || !Number.isInteger(bookings) || bookings < 0) {
    errors.bookings = 'Enter a whole number.'
  }
  if (form.revenue === '' || Number.isNaN(revenue) || revenue < 0) {
    errors.revenue = 'Enter a valid amount.'
  }
  if (!form.hours.trim()) errors.hours = 'Enter the working hours.'
  if (!specialties.length) errors.specialties = 'Add at least one specialty.'
  if (!STATUSES.includes(form.status)) errors.status = 'Choose a status.'
  return errors
}

function nextStaffId(staff) {
  const highest = staff.reduce((current, member) => {
    const match = /^ST-(\d+)$/.exec(member.id || '')
    return match ? Math.max(current, Number(match[1])) : current
  }, 0)
  return `ST-${highest + 1}`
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

export default function StaffPage() {
  const navigate = useNavigate()
  const [staff, setStaff] = useLocalStorage(STORAGE_KEY, adminStaff)
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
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
  }, [query, roleFilter, statusFilter])

  const roleOptions = useMemo(() => {
    const roles = [...new Set([...staff.map((member) => member.role), ...adminStaff.map((member) => member.role)])]
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b))
    return roles.map((role) => ({ value: role, label: role }))
  }, [staff])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return staff
      .filter((member) => {
        const matchesQuery =
          !needle ||
          [member.name, member.role, member.email, member.phone, ...(member.specialties || [])].some(
            (value) => String(value).toLowerCase().includes(needle),
          )
        return (
          matchesQuery &&
          (roleFilter === 'all' || member.role === roleFilter) &&
          (statusFilter === 'all' || member.status === statusFilter)
        )
      })
      .sort((a, b) => b.revenue - a.revenue)
  }, [staff, query, roleFilter, statusFilter])

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE)

  useEffect(() => {
    if (page > pageCount && pageCount > 0) setPage(pageCount)
  }, [page, pageCount])

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const memberToDelete = staff.find((member) => member.id === deleteId)
  const hasFilters = Boolean(query || roleFilter !== 'all' || statusFilter !== 'all')

  const stats = [
    {
      label: 'Team members',
      value: staff.length,
      hint: 'Across all roles',
      icon: Users,
    },
    {
      label: 'Active',
      value: staff.filter((member) => member.status === 'Active').length,
      hint: 'Currently on the book',
      icon: BadgeCheck,
    },
    {
      label: 'Bookings',
      value: staff.reduce((total, member) => total + (member.bookings || 0), 0),
      hint: 'Total assignments',
      icon: Clock3,
    },
    {
      label: 'Revenue',
      value: formatCurrency(staff.reduce((total, member) => total + (member.revenue || 0), 0)),
      hint: 'Generated by the team',
      icon: Wallet,
    },
  ]

  const clearFilters = () => {
    setQuery('')
    setRoleFilter('all')
    setStatusFilter('all')
  }

  const openCreate = () => {
    setEditing(null)
    setForm({ ...emptyForm })
    setErrors({})
    setFormOpen(true)
  }

  const openEdit = (member) => {
    setEditing(member)
    setForm({
      name: member.name,
      role: member.role,
      email: member.email,
      phone: member.phone,
      commission: String(member.commission),
      rating: String(member.rating),
      bookings: String(member.bookings),
      revenue: String(member.revenue),
      hours: member.hours,
      specialties: (member.specialties || []).join(', '),
      status: member.status,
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

  const saveStaff = (event) => {
    event.preventDefault()
    const nextErrors = validateStaff(form, staff, editing)
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    const record = {
      ...editing,
      id: editing?.id || nextStaffId(staff),
      name: form.name.trim(),
      role: form.role.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      commission: Number(form.commission),
      rating: Number(form.rating),
      bookings: Number(form.bookings),
      revenue: Number(form.revenue),
      hours: form.hours.trim(),
      specialties: form.specialties
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      status: form.status,
    }

    setStaff((current) =>
      editing
        ? current.map((member) => (member.id === editing.id ? { ...member, ...record } : member))
        : [record, ...current],
    )
    setFormOpen(false)
    setEditing(null)
    setErrors({})
  }

  const deleteMember = () => {
    if (!deleteId) return
    setStaff((current) => current.filter((member) => member.id !== deleteId))
    setDeleteId(null)
  }

  const columns = [
    {
      header: 'Team member',
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div className="min-w-0">
            <p className="font-medium text-charcoal">{row.name}</p>
            <p className="mt-0.5 text-xs text-charcoal/45">{row.role}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Working hours',
      render: (row) => <p className="max-w-[180px] text-xs text-charcoal/65">{row.hours}</p>,
    },
    {
      header: 'Bookings',
      render: (row) => <span className="text-charcoal">{row.bookings}</span>,
    },
    {
      header: 'Revenue',
      render: (row) => (
        <span className="font-medium text-charcoal">{formatCurrency(row.revenue)}</span>
      ),
    },
    {
      header: 'Rating',
      render: (row) => (
        <span className="inline-flex items-center gap-1.5 text-charcoal">
          <Star className="h-3.5 w-3.5 fill-champagne text-champagne-dark" />
          {Number(row.rating).toFixed(1)}
        </span>
      ),
    },
    {
      header: 'Commission',
      render: (row) => <Badge tone="burgundy">{row.commission}%</Badge>,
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
              { label: 'View profile', icon: Eye, onClick: () => navigate(`/admin/staff/${row.id}`) },
              { label: 'Edit member', icon: Pencil, onClick: () => openEdit(row) },
              { divider: true, label: '' },
              { label: 'Delete member', icon: Trash2, onClick: () => setDeleteId(row.id) },
            ]}
          />
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Admin / Business"
        title="Staff"
        description="Your team, their schedules and the work they do beautifully."
        actions={
          <Button leftIcon={Plus} onClick={openCreate}>
            Add staff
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
                  aria-label="Search staff"
                  placeholder="Search name, role, specialty or email…"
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
                  label="Role"
                  value={roleFilter}
                  onChange={setRoleFilter}
                  options={[{ value: 'all', label: 'All roles' }, ...roleOptions]}
                  className="w-[170px]"
                />
                <FilterSelect
                  label="Status"
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={[{ value: 'all', label: 'All statuses' }, ...statusOptions]}
                  className="w-[145px]"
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
                  onRowClick={(row) => navigate(`/admin/staff/${row.id}`)}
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
                  title="No staff found"
                  description="Try another search or clear the filters to see the whole team."
                  action={
                    hasFilters ? (
                      <Button variant="outline" onClick={clearFilters}>
                        Clear filters
                      </Button>
                    ) : (
                      <Button variant="outline" leftIcon={Plus} onClick={openCreate}>
                        Add staff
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
        title={editing ? 'Edit team member' : 'New team member'}
        description={
          editing ? `Update the profile for ${editing.name}.` : 'Add a member to the studio team.'
        }
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form={FORM_ID}>
              {editing ? 'Save changes' : 'Add staff'}
            </Button>
          </>
        }
      >
        <form id={FORM_ID} onSubmit={saveStaff} noValidate className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Full name"
            value={form.name}
            onChange={(event) => updateForm('name', event.target.value)}
            error={errors.name}
            placeholder="e.g. Maya Chen"
          />
          <Input
            label="Role"
            value={form.role}
            onChange={(event) => updateForm('role', event.target.value)}
            error={errors.role}
            placeholder="e.g. Creative Director"
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(event) => updateForm('email', event.target.value)}
            error={errors.email}
            placeholder="name@velora.studio"
          />
          <Input
            label="Phone"
            value={form.phone}
            onChange={(event) => updateForm('phone', event.target.value)}
            error={errors.phone}
            placeholder="+1 (310) 555 0100"
          />
          <Input
            label="Commission (%)"
            type="number"
            min="0"
            max="100"
            step="1"
            value={form.commission}
            onChange={(event) => updateForm('commission', event.target.value)}
            error={errors.commission}
          />
          <Input
            label="Rating"
            type="number"
            min="0"
            max="5"
            step="0.1"
            value={form.rating}
            onChange={(event) => updateForm('rating', event.target.value)}
            error={errors.rating}
          />
          <Input
            label="Bookings"
            type="number"
            min="0"
            step="1"
            value={form.bookings}
            onChange={(event) => updateForm('bookings', event.target.value)}
            error={errors.bookings}
          />
          <Input
            label="Revenue"
            type="number"
            min="0"
            step="1"
            value={form.revenue}
            onChange={(event) => updateForm('revenue', event.target.value)}
            error={errors.revenue}
          />
          <div className="sm:col-span-2">
            <Input
              label="Working hours"
              value={form.hours}
              onChange={(event) => updateForm('hours', event.target.value)}
              error={errors.hours}
              placeholder="Tue – Sat · 9:00 – 18:00"
            />
          </div>
          <div className="sm:col-span-2">
            <Input
              label="Specialties"
              value={form.specialties}
              onChange={(event) => updateForm('specialties', event.target.value)}
              error={errors.specialties}
              hint="Separate each specialty with a comma."
              placeholder="Cutting, Colour, Styling"
            />
          </div>
          <Select
            label="Status"
            options={statusOptions}
            value={form.status}
            onChange={(event) => updateForm('status', event.target.value)}
            error={errors.status}
          />
        </form>
      </Modal>

      <Modal
        open={Boolean(memberToDelete)}
        onClose={() => setDeleteId(null)}
        title="Delete team member?"
        description="This removes the member from the local team directory."
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Keep member
            </Button>
            <Button onClick={deleteMember}>Delete member</Button>
          </>
        }
      >
        {memberToDelete && (
          <div className="flex items-center gap-3 rounded-card border border-charcoal/10 bg-ivory/60 p-4">
            <Avatar name={memberToDelete.name} size="md" />
            <div className="min-w-0">
              <p className="font-medium text-charcoal">{memberToDelete.name}</p>
              <p className="mt-1 truncate text-xs text-charcoal/50">
                {memberToDelete.id} · {memberToDelete.role}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
