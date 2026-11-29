import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from '@/lib/router'
import {
  ArrowLeft,
  CalendarCheck2,
  Check,
  Clock3,
  Mail,
  Pencil,
  Phone,
  Sparkles,
  Star,
  UserRound,
  Wallet,
} from '@/components/common/Icon'
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  EmptyState,
  Input,
  Modal,
} from '@/components/common'
import { StatusBadge } from '@/components/admin/AdminUi'
import { adminAppointments, adminServices, adminStaff } from '@/data/admin'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { formatCurrency, formatDate, formatTime } from '@/utils/formatters'
import { cn } from '@/utils/cn'

const STORAGE_KEY = 'velora-admin-staff'
const FORM_ID = 'admin-staff-details-form'

const emptyForm = {
  role: '',
  commission: '',
  hours: '',
}

function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded bg-charcoal/10', className)} />
}

function PerformanceCard({ label, value, detail, icon: Icon }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-charcoal/45">{label}</p>
          <p className="mt-3 font-display text-3xl text-charcoal">{value}</p>
          {detail && <p className="mt-2 text-xs text-charcoal/45">{detail}</p>}
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose/60 text-burgundy">
          <Icon className="h-4 w-4" />
        </span>
      </div>
    </Card>
  )
}

function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="inline-flex items-center gap-2 text-xs text-charcoal/45">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </dt>
      <dd className="max-w-[65%] text-right text-sm text-charcoal">{value || '—'}</dd>
    </div>
  )
}

export default function StaffDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [staff, setStaff] = useLocalStorage(STORAGE_KEY, adminStaff)
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  const member = staff.find((entry) => entry.id === id)

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 350)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    if (member) {
      setForm({
        role: member.role,
        commission: String(member.commission),
        hours: member.hours,
      })
    }
  }, [member])

  const bookings = member
    ? adminAppointments.filter((appointment) => appointment.staff === member.name)
    : []

  const services = member
    ? adminServices.filter((service) => service.assignedStaff?.includes(member.name))
    : []

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const openEdit = () => {
    if (!member) return
    setForm({
      role: member.role,
      commission: String(member.commission),
      hours: member.hours,
    })
    setErrors({})
    setFormOpen(true)
  }

  const saveProfile = (event) => {
    event.preventDefault()
    if (!member) return

    const nextErrors = {}
    const commission = Number(form.commission)
    if (!form.role.trim()) nextErrors.role = 'Enter a role.'
    if (form.commission === '' || Number.isNaN(commission) || commission < 0 || commission > 100) {
      nextErrors.commission = 'Enter a value between 0 and 100.'
    }
    if (!form.hours.trim()) nextErrors.hours = 'Enter the working hours.'
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    setStaff((current) =>
      current.map((entry) =>
        entry.id === member.id
          ? {
              ...entry,
              role: form.role.trim(),
              commission,
              hours: form.hours.trim(),
            }
          : entry,
      ),
    )
    setFormOpen(false)
    setErrors({})
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button as={Link} to="/admin/staff" variant="ghost" leftIcon={ArrowLeft} className="-ml-4">
          Back to staff
        </Button>
        <p className="text-xs text-charcoal/45">Team member · {id}</p>
      </div>

      {loading ? (
        <div className="space-y-6">
          <Card className="space-y-5 p-6">
            <div className="flex items-center gap-4">
              <Skeleton className="h-16 w-16 rounded-full" />
              <div className="space-y-3">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-3 w-64" />
              </div>
            </div>
            <Skeleton className="h-20 w-full" />
          </Card>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
            <Skeleton className="h-80 w-full" />
          </div>
        </div>
      ) : !member ? (
        <EmptyState
          icon={UserRound}
          title="Team member not found"
          description={`No staff member matches the id ${id || 'unknown'}. They may have been removed from the directory.`}
          action={
            <Button variant="outline" leftIcon={ArrowLeft} onClick={() => navigate('/admin/staff')}>
              Back to staff
            </Button>
          }
        />
      ) : (
        <>
          <Card className="relative overflow-hidden">
            <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-champagne/10 blur-2xl" />
            <div className="relative flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <Avatar name={member.name} size="lg" className="h-16 w-16 text-lg" />
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-2xl text-charcoal sm:text-3xl">{member.name}</h2>
                    <StatusBadge status={member.status} />
                  </div>
                  <p className="mt-2 text-sm text-charcoal/55">{member.role}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-charcoal/55">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" />
                      {member.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5" />
                      {member.phone}
                    </span>
                  </div>
                </div>
              </div>
              <Button variant="secondary" leftIcon={Pencil} onClick={openEdit}>
                Edit profile
              </Button>
            </div>
            <div className="relative flex flex-wrap gap-x-8 gap-y-3 border-t border-charcoal/10 bg-ivory/40 px-6 py-4 text-xs text-charcoal/55">
              <span className="inline-flex items-center gap-1.5">
                <UserRound className="h-3.5 w-3.5" />
                {member.id}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5" />
                {member.hours}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wallet className="h-3.5 w-3.5" />
                {member.commission}% commission
              </span>
            </div>
          </Card>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <div className="grid gap-4 sm:grid-cols-2">
                <PerformanceCard
                  label="Bookings"
                  value={member.bookings}
                  detail="Total assignments"
                  icon={CalendarCheck2}
                />
                <PerformanceCard
                  label="Revenue"
                  value={formatCurrency(member.revenue)}
                  detail="Across assigned appointments"
                  icon={Wallet}
                />
                <PerformanceCard
                  label="Rating"
                  value={Number(member.rating).toFixed(1)}
                  detail="Client satisfaction"
                  icon={Star}
                />
                <PerformanceCard
                  label="Commission"
                  value={`${member.commission}%`}
                  detail="Based on booking revenue"
                  icon={Sparkles}
                />
              </div>

              <Card className="overflow-hidden">
                <CardHeader
                  title="Recent bookings"
                  description="Appointments assigned to this team member."
                  action={<Badge tone="burgundy">{bookings.length} booked</Badge>}
                />
                {bookings.length ? (
                  <div className="divide-y divide-charcoal/5">
                    {bookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-charcoal">{booking.service}</p>
                          <p className="mt-1 truncate text-xs text-charcoal/50">
                            {booking.id} · {booking.client}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                          <span className="inline-flex items-center gap-1.5 text-xs text-charcoal/55">
                            <CalendarCheck2 className="h-3.5 w-3.5" />
                            {formatDate(`${booking.date}T12:00:00`)}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs text-charcoal/55">
                            <Clock3 className="h-3.5 w-3.5" />
                            {formatTime(booking.time)}
                          </span>
                          <StatusBadge status={booking.status} />
                          <span className="text-sm font-medium text-charcoal">
                            {formatCurrency(booking.price)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <CardContent>
                    <EmptyState
                      icon={CalendarCheck2}
                      title="No bookings yet"
                      description="Assigned appointments will appear here."
                      className="min-h-[180px]"
                    />
                  </CardContent>
                )}
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="overflow-hidden">
                <CardHeader title="Profile" description="Contact and role details." />
                <CardContent>
                  <dl className="space-y-4">
                    <DetailRow icon={UserRound} label="Role" value={member.role} />
                    <DetailRow icon={Clock3} label="Working hours" value={member.hours} />
                    <DetailRow icon={Wallet} label="Commission" value={`${member.commission}%`} />
                    <DetailRow icon={Star} label="Rating" value={Number(member.rating).toFixed(1)} />
                    <DetailRow icon={Mail} label="Email" value={member.email} />
                    <DetailRow icon={Phone} label="Phone" value={member.phone} />
                  </dl>
                </CardContent>
              </Card>

              <Card className="overflow-hidden">
                <CardHeader title="Specialties" description="Services this member specializes in." />
                <CardContent className="flex flex-wrap gap-2">
                  {member.specialties?.length ? (
                    member.specialties.map((specialty) => (
                      <Badge key={specialty} tone="rose">
                        {specialty}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-sm text-charcoal/50">No specialties listed.</p>
                  )}
                </CardContent>
              </Card>

              <Card className="overflow-hidden">
                <CardHeader title="Assigned services" description="Services this member can deliver." />
                {services.length ? (
                  <div className="divide-y divide-charcoal/5">
                    {services.map((service) => (
                      <div key={service.id} className="flex items-center justify-between gap-3 px-6 py-4">
                        <div className="min-w-0">
                          <p className="text-sm text-charcoal">{service.name}</p>
                          <p className="mt-1 text-xs text-charcoal/50">
                            {service.category} · {service.duration}
                          </p>
                        </div>
                        <span className="font-medium text-burgundy">{formatCurrency(service.price)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <CardContent>
                    <EmptyState
                      icon={Sparkles}
                      title="No services assigned"
                      description="Assigned services will appear here."
                      className="min-h-[180px]"
                    />
                  </CardContent>
                )}
              </Card>
            </div>
          </div>
        </>
      )}

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title="Edit team member"
        description="Update role, commission and working hours."
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form={FORM_ID} leftIcon={Check}>
              Save changes
            </Button>
          </>
        }
      >
        <form id={FORM_ID} onSubmit={saveProfile} noValidate className="grid gap-5">
          <Input
            label="Role"
            value={form.role}
            onChange={(event) => updateForm('role', event.target.value)}
            error={errors.role}
            placeholder="e.g. Creative Director"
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
            label="Working hours"
            value={form.hours}
            onChange={(event) => updateForm('hours', event.target.value)}
            error={errors.hours}
            placeholder="Tue – Sat · 9:00 – 18:00"
          />
        </form>
      </Modal>
    </div>
  )
}
