import { useMemo, useState } from 'react'
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  Select,
} from '@/components/common'
import { AdminPageHeader, FilterSelect, StatusBadge } from '@/components/admin/AdminUi'
import { adminAppointments, adminClients, adminServices, adminStaff } from '@/data/admin'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { formatCurrency, formatDate, formatTime } from '@/utils/formatters'
import { cn } from '@/utils/cn'
import {
  ArrowRight,
  CalendarClock,
  CalendarDays,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  Clock3,
  CreditCard,
  Plus,
  UserRound,
} from '@/components/common/Icon'

const STORAGE_KEY = 'velora-admin-appointments'
const FORM_ID = 'calendar-appointment-form'
const STATUSES = ['Confirmed', 'Checked in', 'Pending', 'Cancelled']
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const clientOptions = adminClients.map((client) => ({ value: client.name, label: client.name }))
const serviceOptions = adminServices.map((service) => ({ value: service.name, label: service.name }))
const staffOptions = adminStaff.map((member) => ({ value: member.name, label: member.name }))
const statusOptions = STATUSES.map((status) => ({ value: status, label: status }))

const viewOptions = [
  { value: 'month', label: 'Month', icon: CalendarRange },
  { value: 'week', label: 'Week', icon: CalendarDays },
  { value: 'day', label: 'Day', icon: CalendarClock },
]

const statusDots = {
  Confirmed: 'bg-emerald-500',
  'Checked in': 'bg-champagne-dark',
  Pending: 'bg-amber-500',
  Cancelled: 'bg-red-400',
}

const emptyForm = {
  client: '',
  service: '',
  staff: '',
  date: '',
  time: '',
  status: 'Confirmed',
  notes: '',
}

function pad(value) {
  return String(value).padStart(2, '0')
}

function toLocalISO(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function parseISODate(value) {
  const [year, month, day] = String(value || '')
    .split('-')
    .map(Number)
  if (!year || !month || !day) return new Date()
  return new Date(year, month - 1, day)
}

function addDays(date, amount) {
  const next = new Date(date)
  next.setDate(next.getDate() + amount)
  return next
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

function fromTimeInput(value) {
  if (!value) return ''
  const [hours, minutes] = value.split(':').map(Number)
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return ''
  return `${pad(hours % 12 || 12)}:${pad(minutes)} ${hours >= 12 ? 'PM' : 'AM'}`
}

function getDays(visibleDate, view) {
  const date = parseISODate(visibleDate)
  if (view === 'day') return [date]
  if (view === 'week') {
    const start = addDays(date, -((date.getDay() + 6) % 7))
    return Array.from({ length: 7 }, (_, index) => addDays(start, index))
  }
  const first = new Date(date.getFullYear(), date.getMonth(), 1)
  const offset = (first.getDay() + 6) % 7
  const start = addDays(first, -offset)
  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  return Array.from({ length: Math.ceil((offset + daysInMonth) / 7) * 7 }, (_, index) => addDays(start, index))
}

function getPeriodLabel(visibleDate, view) {
  const date = parseISODate(visibleDate)
  if (view === 'day') {
    return formatDate(date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
  }
  if (view === 'week') {
    const days = getDays(visibleDate, 'week')
    const start = formatDate(days[0], { month: 'short', day: 'numeric' })
    const end = formatDate(days[6], {
      month: days[0].getMonth() === days[6].getMonth() ? undefined : 'short',
      day: 'numeric',
    })
    return `${start} – ${end}, ${days[6].getFullYear()}`
  }
  return formatDate(new Date(date.getFullYear(), date.getMonth(), 1), { month: 'long', year: 'numeric' })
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

function nextAppointmentId(appointments) {
  const highest = appointments.reduce((current, appointment) => {
    const match = /^APT-(\d+)$/.exec(appointment.id || '')
    return match ? Math.max(current, Number(match[1])) : current
  }, 0)
  return `APT-${highest + 1}`
}

function CalendarCard({ appointment, compact = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full rounded-control border border-charcoal/10 bg-white p-2 text-left shadow-soft transition-all hover:-translate-y-px hover:border-champagne hover:shadow-lift',
        appointment.status === 'Cancelled' && 'opacity-60',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-burgundy">{displayTime(appointment.time)}</span>
        <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', statusDots[appointment.status])} />
      </div>
      <p className="mt-1 truncate text-xs font-medium text-charcoal">
        {compact ? appointment.client : `${appointment.client} · ${appointment.service}`}
      </p>
      {!compact && <p className="mt-0.5 truncate text-[11px] text-charcoal/45">{appointment.staff}</p>}
    </button>
  )
}

export default function CalendarPage() {
  const [appointments, setAppointments] = useLocalStorage(STORAGE_KEY, adminAppointments)
  const [view, setView] = useState('month')
  const [visibleDate, setVisibleDate] = useState(() => adminAppointments[0]?.date || toLocalISO())
  const [staffFilter, setStaffFilter] = useState('all')
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(() => ({ ...emptyForm, date: visibleDate }))
  const [errors, setErrors] = useState({})
  const [selectedId, setSelectedId] = useState(null)

  const days = useMemo(() => getDays(visibleDate, view), [visibleDate, view])
  const visibleKeys = useMemo(() => new Set(days.map(toLocalISO)), [days])
  const visibleAppointments = useMemo(
    () =>
      appointments
        .filter(
          (item) =>
            visibleKeys.has(item.date) && (staffFilter === 'all' || item.staff === staffFilter),
        )
        .sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time)),
    [appointments, visibleKeys, staffFilter],
  )
  const appointmentsByDay = useMemo(() => {
    const grouped = new Map()
    visibleAppointments.forEach((appointment) => {
      const key = appointment.date
      grouped.set(key, [...(grouped.get(key) || []), appointment])
    })
    return grouped
  }, [visibleAppointments])

  const selectedAppointment = appointments.find((item) => item.id === selectedId)
  const today = toLocalISO()
  const periodLabel = getPeriodLabel(visibleDate, view)

  const navigate = (direction) => {
    const current = parseISODate(visibleDate)
    if (view === 'month') {
      setVisibleDate(toLocalISO(new Date(current.getFullYear(), current.getMonth() + direction, 1)))
      return
    }
    setVisibleDate(toLocalISO(addDays(current, direction * (view === 'week' ? 7 : 1))))
  }

  const openCreate = (preset = {}) => {
    setForm({ ...emptyForm, date: visibleDate, ...preset })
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
    const record = {
      id: nextAppointmentId(appointments),
      client: form.client.trim(),
      service: form.service,
      staff: form.staff,
      date: form.date,
      time: fromTimeInput(form.time),
      status: form.status,
      price: service?.price || 0,
      notes: form.notes.trim(),
    }

    setAppointments((current) => [record, ...current])
    setVisibleDate(form.date)
    setSelectedId(record.id)
    setFormOpen(false)
  }

  const renderMonth = () => (
    <>
      <div className="lg:hidden">
        {days
          .filter((date) => toLocalISO(date).slice(0, 7) === visibleDate.slice(0, 7))
          .map((date) => {
            const key = toLocalISO(date)
            const dayAppointments = appointmentsByDay.get(key) || []
            if (!dayAppointments.length) return null
            return (
              <div key={key} className="flex items-center gap-3 border-b border-charcoal/10 p-4">
                <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-control bg-rose/50 text-burgundy">
                  <span className="text-[10px] uppercase tracking-[0.12em]">
                    {new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date)}
                  </span>
                  <span className="font-display text-lg leading-none">{date.getDate()}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-charcoal">
                    {dayAppointments.length} {dayAppointments.length === 1 ? 'appointment' : 'appointments'}
                  </p>
                  <p className="truncate text-xs text-charcoal/55">
                    {dayAppointments.map((item) => item.service).join(' · ')}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={`View ${displayDate(key)}`}
                  onClick={() => {
                    setVisibleDate(key)
                    setView('day')
                  }}
                  leftIcon={ArrowRight}
                />
              </div>
            )
          })}
        {!days.some(
          (date) =>
            toLocalISO(date).slice(0, 7) === visibleDate.slice(0, 7) &&
            (appointmentsByDay.get(toLocalISO(date)) || []).length,
        ) && (
          <EmptyState
            icon={CalendarDays}
            title="No appointments this month"
            description="Use the add button to create your first appointment."
          />
        )}
      </div>
      <div className="hidden lg:block">
      <div className="grid grid-cols-7 border-b border-charcoal/10">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="px-3 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal/45"
          >
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 border-charcoal/10">
        {days.map((date) => {
          const key = toLocalISO(date)
          const dayAppointments = appointmentsByDay.get(key) || []
          const isToday = key === today
          const isCurrentMonth = key.slice(0, 7) === visibleDate.slice(0, 7)

          return (
            <div
              key={key}
              className={cn(
                'group min-h-[132px] border-b border-r border-charcoal/10 p-2.5 transition-colors',
                isCurrentMonth ? 'bg-white' : 'bg-ivory/50',
                isToday && 'bg-rose/20 ring-1 ring-inset ring-champagne',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setVisibleDate(key)
                    setView('day')
                  }}
                  aria-label={`View ${displayDate(key)}`}
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium transition-colors hover:bg-rose hover:text-burgundy',
                    isToday
                      ? 'bg-burgundy text-ivory'
                      : isCurrentMonth
                        ? 'text-charcoal'
                        : 'text-charcoal/35',
                  )}
                >
                  {date.getDate()}
                </button>
                <button
                  type="button"
                  onClick={() => openCreate({ date: key })}
                  aria-label={`Add appointment on ${displayDate(key)}`}
                  className="flex h-6 w-6 items-center justify-center rounded-full text-charcoal/45 opacity-0 transition-all hover:bg-rose hover:text-burgundy focus-visible:opacity-100 group-hover:opacity-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              {dayAppointments.length ? (
                <div className="mt-2 space-y-1.5">
                  {dayAppointments.slice(0, 3).map((appointment) => (
                    <CalendarCard
                      key={appointment.id}
                      appointment={appointment}
                      compact
                      onClick={() => setSelectedId(appointment.id)}
                    />
                  ))}
                  {dayAppointments.length > 3 && (
                    <button
                      type="button"
                      onClick={() => {
                        setVisibleDate(key)
                        setView('day')
                      }}
                      className="w-full rounded px-1 py-0.5 text-left text-[11px] font-medium text-burgundy hover:underline"
                    >
                      +{dayAppointments.length - 3} more
                    </button>
                  )}
                </div>
              ) : (
                <EmptyState
                  icon={CalendarDays}
                  title="Open"
                  className="!min-h-0 !border-0 !bg-transparent !px-0 !py-2 [&>h3]:!font-normal [&>h3]:!text-[11px] [&>h3]:!text-charcoal/40 [&>span]:!mb-1 [&>span]:!h-6 [&>span]:!w-6"
                />
              )}
            </div>
          )
        })}
      </div>
      </div>
    </>
  )

  const renderAgenda = () => (
    <div className="space-y-5">
      {days.map((date) => {
        const key = toLocalISO(date)
        const dayAppointments = appointmentsByDay.get(key) || []

        return (
          <section key={key} className="overflow-hidden rounded-card border border-charcoal/10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal/10 bg-ivory/60 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="font-display text-lg text-charcoal">
                  {formatDate(date, { weekday: 'short', month: 'short', day: 'numeric' })}
                </span>
                {key === today && <Badge tone="burgundy">Today</Badge>}
              </div>
              <Badge tone="gold">
                {dayAppointments.length} booking{dayAppointments.length === 1 ? '' : 's'}
              </Badge>
            </div>

            <div className="space-y-3 p-4">
              {dayAppointments.length ? (
                dayAppointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="flex flex-col gap-3 rounded-control border border-charcoal/10 bg-white p-3 shadow-soft sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-2 border-b border-charcoal/5 pb-3 text-xs font-semibold text-burgundy sm:w-24 sm:shrink-0 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-3">
                      <Clock3 className="h-3.5 w-3.5" />
                      {displayTime(appointment.time)}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedId(appointment.id)}
                      className="flex min-w-0 flex-1 items-center gap-3 rounded-control p-1 text-left transition-colors hover:bg-ivory/70"
                    >
                      <Avatar name={appointment.client} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-charcoal">
                          {appointment.client}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-charcoal/50">
                          {appointment.service} · {appointment.staff}
                        </span>
                      </span>
                      <StatusBadge status={appointment.status} />
                      <span className="hidden text-sm font-medium text-charcoal sm:block">
                        {formatCurrency(appointment.price)}
                      </span>
                    </button>
                  </div>
                ))
              ) : (
                <EmptyState
                  icon={CalendarDays}
                  title="No appointments"
                  description="This day is completely open. Add a booking to fill the schedule."
                  className="!min-h-[160px]"
                  action={
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      leftIcon={Plus}
                      onClick={() => openCreate({ date: key })}
                    >
                      Add appointment
                    </Button>
                  }
                />
              )}
            </div>
          </section>
        )
      })}
    </div>
  )

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Admin / Workspace"
        title="Calendar"
        description="Plan appointments and team availability across month, week and day views."
        actions={
          <>
            <Button variant="outline" leftIcon={CalendarDays} onClick={() => setVisibleDate(today)}>
              Today
            </Button>
            <Button leftIcon={Plus} onClick={() => openCreate()}>
              New appointment
            </Button>
          </>
        }
      />

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-charcoal/10 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex flex-wrap items-center gap-1 rounded-control border border-charcoal/10 bg-ivory/60 p-1">
              {viewOptions.map(({ value, label, icon: Icon }) => (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant={view === value ? 'primary' : 'ghost'}
                  leftIcon={Icon}
                  onClick={() => setView(value)}
                  aria-pressed={view === value}
                >
                  {label}
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                leftIcon={ChevronLeft}
                aria-label={`Previous ${view}`}
                onClick={() => navigate(-1)}
              />
              <p className="min-w-[170px] text-center font-display text-base text-charcoal sm:min-w-[230px] sm:text-lg">
                {periodLabel}
              </p>
              <Button
                type="button"
                variant="outline"
                size="icon"
                leftIcon={ChevronRight}
                aria-label={`Next ${view}`}
                onClick={() => navigate(1)}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <FilterSelect
              label="Staff"
              value={staffFilter}
              onChange={setStaffFilter}
              options={[{ value: 'all', label: 'All staff' }, ...staffOptions]}
              className="w-[170px]"
            />
            <Badge tone="burgundy">
              {visibleAppointments.length} booking{visibleAppointments.length === 1 ? '' : 's'}
            </Badge>
          </div>
        </div>

        <div className="p-3 sm:p-5">{view === 'month' ? renderMonth() : renderAgenda()}</div>
      </Card>

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title="New appointment"
        description="Add a visit to the shared studio calendar."
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form={FORM_ID}>
              Add appointment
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
            <label htmlFor="calendar-appointment-notes" className="field-label">
              Notes
            </label>
            <textarea
              id="calendar-appointment-notes"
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
        open={Boolean(selectedAppointment)}
        onClose={() => setSelectedId(null)}
        title={selectedAppointment?.id || 'Appointment'}
        description={
          selectedAppointment
            ? `${displayDate(selectedAppointment.date)} at ${displayTime(selectedAppointment.time)}`
            : undefined
        }
        footer={
          <Button variant="outline" onClick={() => setSelectedId(null)}>
            Close
          </Button>
        }
      >
        {selectedAppointment && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar name={selectedAppointment.client} size="lg" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-xl text-charcoal">{selectedAppointment.client}</p>
                <p className="mt-1 truncate text-xs text-charcoal/50">
                  {adminClients.find((client) => client.name === selectedAppointment.client)?.email ||
                    'Walk-in client'}
                </p>
              </div>
              <StatusBadge status={selectedAppointment.status} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <DetailItem icon={CalendarDays} label="Service" value={selectedAppointment.service} />
              <DetailItem
                icon={UserRound}
                label="Staff"
                value={`${selectedAppointment.staff} · ${
                  adminStaff.find((member) => member.name === selectedAppointment.staff)?.role || 'Team'
                }`}
              />
              <DetailItem icon={Clock3} label="Time" value={displayTime(selectedAppointment.time)} />
              <DetailItem
                icon={CreditCard}
                label="Price"
                value={formatCurrency(selectedAppointment.price)}
              />
            </div>

            <div className="rounded-card border border-charcoal/10 bg-ivory/40 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal/45">
                Notes
              </p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                {selectedAppointment.notes || 'No notes added for this appointment.'}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="rounded-control border border-charcoal/10 bg-ivory/40 p-3">
      <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.1em] text-charcoal/45">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </p>
      <p className="mt-2 truncate text-sm text-charcoal">{value}</p>
    </div>
  )
}
