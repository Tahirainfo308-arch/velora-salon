import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from '@/components/common/Motion'
import {
  BadgeCheck,
  CalendarDays,
  Clock3,
  CreditCard,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  UserRound,
  X,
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
import { adminAppointments, adminClients, adminServices, adminStaff } from '@/data/admin'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { formatCurrency, formatDate, formatTime } from '@/utils/formatters'
import { cn } from '@/utils/cn'

const STORAGE_KEY = 'velora-admin-appointments'
const PAGE_SIZE = 5
const FORM_ID = 'admin-appointment-form'
const STATUSES = ['Confirmed', 'Checked in', 'Pending', 'Cancelled']

const clientOptions = adminClients.map((client) => ({ value: client.name, label: client.name }))
const serviceOptions = adminServices.map((service) => ({ value: service.name, label: service.name }))
const staffOptions = adminStaff.map((member) => ({ value: member.name, label: member.name }))
const statusOptions = STATUSES.map((status) => ({ value: status, label: status }))

const emptyForm = {
  client: '',
  service: '',
  staff: '',
  date: '',
  time: '',
  status: 'Pending',
  notes: '',
}

function pad(value) {
  return String(value).padStart(2, '0')
}

function toLocalISO(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function timeToMinutes(time = '') {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(time).trim())
  if (!match) return 0
  let hours = Number(match[1]) % 12
  if (match[3].toUpperCase() === 'PM') hours += 12
  return hours * 60 + Number(match[2])
}

function displayDate(value) {
  return formatDate(value ? `${value}T12:00:00` : '')
}

function displayTime(value) {
  const minutes = timeToMinutes(value)
  return formatTime(new Date(2000, 0, 1, Math.floor(minutes / 60), minutes % 60))
}

function toTimeInput(value) {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(value || '').trim())
  if (!match) return ''
  let hours = Number(match[1]) % 12
  if (match[3].toUpperCase() === 'PM') hours += 12
  return `${pad(hours)}:${match[2]}`
}

function fromTimeInput(value) {
  if (!value) return ''
  const [hours, minutes] = value.split(':').map(Number)
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return ''
  const suffix = hours >= 12 ? 'PM' : 'AM'
  return `${pad(hours % 12 || 12)}:${pad(minutes)} ${suffix}`
}

function nextAppointmentId(appointments) {
  const highest = appointments.reduce((current, appointment) => {
    const match = /^APT-(\d+)$/.exec(appointment.id || '')
    return match ? Math.max(current, Number(match[1])) : current
  }, 0)
  return `APT-${highest + 1}`
}

function validateAppointment(form) {
  const errors = {}
  if (!form.client.trim()) errors.client = 'Select a client.'
  if (!form.service) errors.service = 'Select a service.'
  if (!form.staff) errors.staff = 'Assign a staff member.'
  if (!form.date) errors.date = 'Choose a date.'
  if (!form.time) errors.time = 'Choose a time.'
  if (!STATUSES.includes(form.status)) errors.status = 'Choose a status.'
  return errors
}

function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded bg-charcoal/10', className)} />
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useLocalStorage(STORAGE_KEY, adminAppointments)
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [staffFilter, setStaffFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [detailsId, setDetailsId] = useState(null)
  const [cancelId, setCancelId] = useState(null)

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 500)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    setPage(1)
  }, [query, statusFilter, staffFilter, dateFilter])

  const today = toLocalISO()
  const dateOptions = useMemo(() => {
    const dates = [...new Set([today, ...appointments.map((item) => item.date)])]
      .filter(Boolean)
      .sort()
    return [
      { value: 'all', label: 'All dates' },
      ...dates.map((date) => ({
        value: date,
        label: date === today ? `Today · ${displayDate(date)}` : displayDate(date),
      })),
    ]
  }, [appointments, today])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return appointments
      .filter((item) => {
        const matchesQuery =
          !needle ||
          [item.client, item.service, item.staff, item.id].some((value) =>
            String(value).toLowerCase().includes(needle),
          )
        return (
          matchesQuery &&
          (statusFilter === 'all' || item.status === statusFilter) &&
          (staffFilter === 'all' || item.staff === staffFilter) &&
          (dateFilter === 'all' || item.date === dateFilter)
        )
      })
      .sort((a, b) => a.date.localeCompare(b.date) || timeToMinutes(a.time) - timeToMinutes(b.time))
  }, [appointments, query, statusFilter, staffFilter, dateFilter])

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE)

  useEffect(() => {
    if (page > pageCount && pageCount > 0) setPage(pageCount)
  }, [page, pageCount])

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const detailAppointment = appointments.find((item) => item.id === detailsId)
  const cancelAppointment = appointments.find((item) => item.id === cancelId)
  const hasFilters = Boolean(query || statusFilter !== 'all' || staffFilter !== 'all' || dateFilter !== 'all')

  const stats = [
    { label: 'Total bookings', value: appointments.length, icon: CalendarDays },
    {
      label: 'Confirmed',
      value: appointments.filter((item) => item.status === 'Confirmed').length,
      icon: BadgeCheck,
    },
    {
      label: 'Awaiting check-in',
      value: appointments.filter((item) => item.status === 'Pending').length,
      icon: Clock3,
    },
    {
      label: 'Booked value',
      value: formatCurrency(
        appointments
          .filter((item) => item.status !== 'Cancelled')
          .reduce((total, item) => total + (Number(item.price) || 0), 0),
      ),
      icon: CreditCard,
    },
  ]

  const clearFilters = () => {
    setQuery('')
    setStatusFilter('all')
    setStaffFilter('all')
    setDateFilter('all')
  }

  const openCreate = () => {
    setEditing(null)
    setForm({ ...emptyForm, date: today })
    setErrors({})
    setFormOpen(true)
  }

  const openEdit = (appointment) => {
    setEditing(appointment)
    setForm({
      client: appointment.client,
      service: appointment.service,
      staff: appointment.staff,
      date: appointment.date,
      time: toTimeInput(appointment.time),
      status: appointment.status,
      notes: appointment.notes || '',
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

  const saveAppointment = (event) => {
    event.preventDefault()
    const nextErrors = validateAppointment(form)
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    const service = adminServices.find((item) => item.name === form.service)
    const existing = editing
    const record = {
      ...existing,
      id: existing?.id || nextAppointmentId(appointments),
      client: form.client.trim(),
      service: form.service,
      staff: form.staff,
      date: form.date,
      time: fromTimeInput(form.time),
      status: form.status,
      price: service?.price || existing?.price || 0,
      notes: form.notes.trim(),
    }

    setAppointments((current) =>
      existing
        ? current.map((item) => (item.id === existing.id ? { ...item, ...record } : item))
        : [record, ...current],
    )
    setFormOpen(false)
    setEditing(null)
    setErrors({})
  }

  const confirmCancel = () => {
    if (!cancelId) return
    setAppointments((current) =>
      current.map((item) => (item.id === cancelId ? { ...item, status: 'Cancelled' } : item)),
    )
    setCancelId(null)
  }

  useEffect(() => {
    if (!detailsId) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setDetailsId(null)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [detailsId])

  const columns = [
    {
      header: 'Appointment',
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.client} size="sm" />
          <div className="min-w-0">
            <p className="font-medium text-charcoal">{row.client}</p>
            <p className="mt-0.5 text-xs text-charcoal/45">{row.id}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Service',
      render: (row) => (
        <div>
          <p className="text-charcoal">{row.service}</p>
          <p className="mt-0.5 text-xs text-charcoal/45">
            {adminServices.find((item) => item.name === row.service)?.duration || 'Service'}
          </p>
        </div>
      ),
    },
    {
      header: 'Staff',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Avatar name={row.staff} size="xs" />
          <span>{row.staff}</span>
        </div>
      ),
    },
    {
      header: 'Date & time',
      render: (row) => (
        <div>
          <p className="text-charcoal">{displayDate(row.date)}</p>
          <p className="mt-0.5 text-xs text-charcoal/45">{displayTime(row.time)}</p>
        </div>
      ),
    },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    { header: 'Price', render: (row) => <span className="font-medium text-charcoal">{formatCurrency(row.price)}</span> },
    {
      header: '',
      render: (row) => (
        <div onClick={(event) => event.stopPropagation()}>
          <Dropdown
            label={`Actions for ${row.id}`}
            className="[&>button]:h-8 [&>button]:px-2"
            trigger={
              <>
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">Actions</span>
              </>
            }
            items={[
              { label: 'View details', icon: CalendarDays, onClick: () => setDetailsId(row.id) },
              { label: 'Edit appointment', icon: Pencil, onClick: () => openEdit(row) },
              ...(row.status !== 'Cancelled'
                ? [{ label: 'Cancel appointment', icon: X, onClick: () => setCancelId(row.id) }]
                : []),
            ]}
          />
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Admin / Bookings"
        title="Appointments"
        description="Manage every client visit, service and team assignment from a single book."
        actions={
          <>
            <Button
              variant="outline"
              leftIcon={CalendarDays}
              onClick={() => {
                setDateFilter(today)
                setQuery('')
                setStatusFilter('all')
                setStaffFilter('all')
              }}
            >
              Today
            </Button>
            <Button leftIcon={Plus} onClick={openCreate}>
              New appointment
            </Button>
          </>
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
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.label} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-charcoal/45">{stat.label}</p>
                      <p className="mt-3 font-display text-3xl text-charcoal">{stat.value}</p>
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
                  aria-label="Search appointments"
                  placeholder="Search client, service, staff or ID…"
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
                  label="Staff"
                  value={staffFilter}
                  onChange={setStaffFilter}
                  options={[{ value: 'all', label: 'All staff' }, ...staffOptions]}
                  className="w-[145px]"
                />
                <FilterSelect
                  label="Date"
                  value={dateFilter}
                  onChange={setDateFilter}
                  options={dateOptions}
                  className="w-[170px]"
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
                <Table columns={columns} data={paginated} onRowClick={(row) => setDetailsId(row.id)} dense />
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
                  icon={CalendarDays}
                  title="No appointments found"
                  description="Try another search or clear the filters to see the full book."
                  action={
                    <Button variant="outline" onClick={clearFilters} disabled={!hasFilters}>
                      Clear filters
                    </Button>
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
        title={editing ? 'Edit appointment' : 'New appointment'}
        description={
          editing
            ? `Update the details for ${editing.id}.`
            : 'Add a visit to the book. Pricing follows the selected service.'
        }
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form={FORM_ID}>
              {editing ? 'Save changes' : 'Add appointment'}
            </Button>
          </>
        }
      >
        <form id={FORM_ID} onSubmit={saveAppointment} noValidate className="grid gap-5 sm:grid-cols-2">
          <Select
            label="Client"
            options={clientOptions}
            placeholder="Choose a client"
            value={form.client}
            onChange={(event) => updateForm('client', event.target.value)}
            error={errors.client}
          />
          <Select
            label="Service"
            options={serviceOptions}
            placeholder="Choose a service"
            value={form.service}
            onChange={(event) => updateForm('service', event.target.value)}
            error={errors.service}
          />
          <Select
            label="Staff"
            options={staffOptions}
            placeholder="Choose a staff member"
            value={form.staff}
            onChange={(event) => updateForm('staff', event.target.value)}
            error={errors.staff}
          />
          <Select
            label="Status"
            options={statusOptions}
            value={form.status}
            onChange={(event) => updateForm('status', event.target.value)}
            error={errors.status}
          />
          <Input
            label="Date"
            type="date"
            value={form.date}
            onChange={(event) => updateForm('date', event.target.value)}
            error={errors.date}
          />
          <Input
            label="Time"
            type="time"
            value={form.time}
            onChange={(event) => updateForm('time', event.target.value)}
            error={errors.time}
          />
          <div className="sm:col-span-2">
            <label htmlFor="appointment-notes" className="field-label">
              Notes
            </label>
            <textarea
              id="appointment-notes"
              rows={4}
              value={form.notes}
              onChange={(event) => updateForm('notes', event.target.value)}
              placeholder="Preferences, preparation or anything the team should know."
              className="field-control resize-none"
            />
          </div>
          <div className="flex items-center justify-between rounded-control border border-charcoal/10 bg-ivory/60 px-4 py-3 sm:col-span-2">
            <span className="text-xs text-charcoal/50">Service price</span>
            <span className="font-display text-lg text-burgundy">
              {formatCurrency(adminServices.find((item) => item.name === form.service)?.price || 0)}
            </span>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(cancelAppointment)}
        onClose={() => setCancelId(null)}
        title="Cancel appointment?"
        description="The visit will stay in the book with a cancelled status."
        footer={
          <>
            <Button variant="outline" onClick={() => setCancelId(null)}>
              Keep appointment
            </Button>
            <Button onClick={confirmCancel}>Cancel appointment</Button>
          </>
        }
      >
        {cancelAppointment && (
          <div className="rounded-control border border-charcoal/10 bg-ivory/60 p-4">
            <div className="flex items-center gap-3">
              <Avatar name={cancelAppointment.client} size="md" />
              <div>
                <p className="font-medium text-charcoal">{cancelAppointment.client}</p>
                <p className="mt-1 text-xs text-charcoal/50">
                  {cancelAppointment.id} · {cancelAppointment.service}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-charcoal/10 pt-4 text-xs text-charcoal/55">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                {displayDate(cancelAppointment.date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5" />
                {displayTime(cancelAppointment.time)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UserRound className="h-3.5 w-3.5" />
                {cancelAppointment.staff}
              </span>
            </div>
          </div>
        )}
      </Modal>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {detailAppointment && (
              <>
                <motion.div
                  key="appointment-drawer-backdrop"
                  className="fixed inset-0 z-[110] bg-charcoal/45"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setDetailsId(null)}
                />
                <motion.aside
                  key="appointment-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label={`Appointment ${detailAppointment.id}`}
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                  className="fixed right-0 top-0 z-[111] flex h-full w-full flex-col overflow-y-auto border-l border-charcoal/10 bg-white shadow-lift sm:max-w-md"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-charcoal/10 bg-ivory/60 px-6 py-5">
                    <div>
                      <p className="eyebrow">Appointment details</p>
                      <h2 className="mt-2 font-display text-2xl text-charcoal">
                        {detailAppointment.id}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDetailsId(null)}
                      aria-label="Close details"
                      className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal/50 transition-colors hover:bg-white hover:text-charcoal"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex-1 space-y-6 px-6 py-6">
                    <div className="flex items-center gap-4">
                      <Avatar name={detailAppointment.client} size="lg" />
                      <div className="min-w-0">
                        <p className="font-display text-xl text-charcoal">{detailAppointment.client}</p>
                        <p className="mt-1 truncate text-xs text-charcoal/50">
                          {adminClients.find((client) => client.name === detailAppointment.client)?.email ||
                            'Walk-in client'}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-card border border-charcoal/10 bg-ivory/40 p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal/45">
                        Service
                      </p>
                      <p className="mt-2 font-display text-lg text-charcoal">
                        {detailAppointment.service}
                      </p>
                      <p className="mt-1 text-xs text-charcoal/50">
                        {adminServices.find((item) => item.name === detailAppointment.service)?.duration ||
                          'Scheduled service'}
                      </p>
                    </div>

                    <dl className="space-y-4">
                      <DetailRow icon={CalendarDays} label="Date" value={displayDate(detailAppointment.date)} />
                      <DetailRow icon={Clock3} label="Time" value={displayTime(detailAppointment.time)} />
                      <DetailRow
                        icon={UserRound}
                        label="Staff"
                        value={`${detailAppointment.staff} · ${
                          adminStaff.find((member) => member.name === detailAppointment.staff)?.role || 'Team'
                        }`}
                      />
                      <DetailRow icon={CreditCard} label="Price" value={formatCurrency(detailAppointment.price)} />
                      <div className="flex items-center justify-between gap-4 border-t border-charcoal/10 pt-4">
                        <dt className="text-xs text-charcoal/45">Status</dt>
                        <dd>
                          <StatusBadge status={detailAppointment.status} />
                        </dd>
                      </div>
                    </dl>

                    <div className="rounded-card border border-charcoal/10 p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal/45">
                        Notes
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                        {detailAppointment.notes || 'No notes added for this appointment.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-end gap-3 border-t border-charcoal/10 bg-ivory/40 px-6 py-4">
                    <Button variant="outline" size="sm" onClick={() => setDetailsId(null)}>
                      Close
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      leftIcon={Pencil}
                      onClick={() => {
                        setDetailsId(null)
                        openEdit(detailAppointment)
                      }}
                    >
                      Edit
                    </Button>
                    {detailAppointment.status !== 'Cancelled' && (
                      <Button
                        size="sm"
                        leftIcon={X}
                        onClick={() => {
                          setDetailsId(null)
                          setCancelId(detailAppointment.id)
                        }}
                      >
                        Cancel visit
                      </Button>
                    )}
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  )
}

function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="inline-flex items-center gap-2 text-xs text-charcoal/45">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </dt>
      <dd className="max-w-[65%] text-right text-sm text-charcoal">{value}</dd>
    </div>
  )
}
