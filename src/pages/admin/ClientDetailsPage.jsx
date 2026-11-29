import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from '@/lib/router'
import {
  ArrowLeft,
  CalendarCheck2,
  CalendarDays,
  Check,
  Clock3,
  Heart,
  Mail,
  Phone,
  Receipt,
  UserRound,
  Wallet,
} from '@/components/common/Icon'
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  EmptyState,
} from '@/components/common'
import { StatusBadge } from '@/components/admin/AdminUi'
import { adminAppointments, adminClients, adminPayments, adminServices } from '@/data/admin'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { formatCurrency, formatDate, formatTime } from '@/utils/formatters'
import { cn } from '@/utils/cn'

const STORAGE_KEY = 'velora-admin-clients'

function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded bg-charcoal/10', className)} />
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

function Metric({ label, value, icon: Icon }) {
  return (
    <div className="rounded-card border border-charcoal/10 bg-white/70 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] uppercase tracking-[0.12em] text-charcoal/45">{label}</p>
        <Icon className="h-4 w-4 text-burgundy/70" />
      </div>
      <p className="mt-3 font-display text-2xl text-charcoal">{value}</p>
    </div>
  )
}

export default function ClientDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [clients, setClients] = useLocalStorage(STORAGE_KEY, adminClients)
  const [loading, setLoading] = useState(true)
  const [noteDraft, setNoteDraft] = useState('')

  const client = clients.find((entry) => entry.id === id)
  const noteValue = client?.notes || ''
  const noteDirty = noteDraft !== noteValue

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 350)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    setNoteDraft(noteValue)
  }, [noteValue])

  const visits = useMemo(() => {
    if (!client) return []
    const ownAppointments = adminAppointments.filter((appointment) => appointment.client === client.name)
    if (ownAppointments.length) return ownAppointments
    const relatedAppointments = adminAppointments.filter(
      (appointment) => appointment.service === client.favoriteService,
    )
    return (relatedAppointments.length ? relatedAppointments : adminAppointments).slice(0, 3)
  }, [client])

  const hasOwnVisits = Boolean(client && adminAppointments.some((item) => item.client === client.name))

  const payments = client
    ? adminPayments.filter((payment) => payment.client === client.name).slice(0, 4)
    : []

  const assignedServices = client
    ? adminServices.filter((service) => service.name === client.favoriteService).slice(0, 2)
    : []

  const saveNote = () => {
    if (!client || !noteDirty) return
    const saved = noteDraft.trim()
    setClients((current) =>
      current.map((entry) => (entry.id === client.id ? { ...entry, notes: saved } : entry)),
    )
    setNoteDraft(saved)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button as={Link} to="/admin/clients" variant="ghost" leftIcon={ArrowLeft} className="-ml-4">
          Back to clients
        </Button>
        <p className="text-xs text-charcoal/45">Client record · {id}</p>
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
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-56 w-full" />
            </div>
            <Skeleton className="h-80 w-full" />
          </div>
        </div>
      ) : !client ? (
        <EmptyState
          icon={UserRound}
          title="Client not found"
          description={`No client matches the id ${id || 'unknown'}. It may have been removed from the directory.`}
          action={
            <Button variant="outline" leftIcon={ArrowLeft} onClick={() => navigate('/admin/clients')}>
              Back to clients
            </Button>
          }
        />
      ) : (
        <>
          <Card className="relative overflow-hidden">
            <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-champagne/10 blur-2xl" />
            <div className="relative flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <Avatar name={client.name} size="lg" className="h-16 w-16 text-lg" />
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-2xl text-charcoal sm:text-3xl">{client.name}</h2>
                    <StatusBadge status={client.status} />
                  </div>
                  <p className="mt-2 text-sm text-charcoal/55">Client since {formatDate(`${client.joined}T12:00:00`)}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-charcoal/55">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" />
                      {client.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5" />
                      {client.phone}
                    </span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Metric label="Lifetime spend" value={formatCurrency(client.totalSpent)} icon={Wallet} />
                <Metric label="Visits" value={client.visits} icon={CalendarCheck2} />
                <Metric
                  label="Favorite service"
                  value={<span className="block max-w-[150px] truncate text-base">{client.favoriteService}</span>}
                  icon={Heart}
                />
              </div>
            </div>
            <div className="relative flex flex-wrap gap-x-8 gap-y-3 border-t border-charcoal/10 bg-ivory/40 px-6 py-4 text-xs text-charcoal/55">
              <span className="inline-flex items-center gap-1.5">
                <UserRound className="h-3.5 w-3.5" />
                {client.id}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                Joined {formatDate(`${client.joined}T12:00:00`)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Receipt className="h-3.5 w-3.5" />
                {payments.length} recorded payment{payments.length === 1 ? '' : 's'}
              </span>
            </div>
          </Card>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <Card className="overflow-hidden">
                <CardHeader
                  title="Visit history"
                  description={
                    hasOwnVisits
                      ? 'Appointments booked under this client.'
                      : 'Recent studio visits for this service.'
                  }
                  action={<Badge tone="burgundy">{visits.length} visits</Badge>}
                />
                <div className="divide-y divide-charcoal/5">
                  {visits.map((visit) => (
                    <div key={visit.id} className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="font-medium text-charcoal">{visit.service}</p>
                        <p className="mt-1 text-xs text-charcoal/50">
                          {visit.id} · with {visit.staff}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                        <span className="inline-flex items-center gap-1.5 text-xs text-charcoal/55">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {formatDate(`${visit.date}T12:00:00`)}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-charcoal/55">
                          <Clock3 className="h-3.5 w-3.5" />
                          {formatTime(visit.time)}
                        </span>
                        <StatusBadge status={visit.status} />
                        <span className="text-sm font-medium text-charcoal">
                          {formatCurrency(visit.price)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="overflow-hidden">
                <CardHeader
                  title="Client notes"
                  description="Preferences and details the team should remember."
                  action={
                    <Badge tone={noteDirty ? 'gold' : 'neutral'}>
                      {noteDirty ? 'Unsaved changes' : 'Up to date'}
                    </Badge>
                  }
                />
                <CardContent>
                  <label htmlFor="client-detail-notes" className="field-label">
                    Notes
                  </label>
                  <textarea
                    id="client-detail-notes"
                    rows={5}
                    value={noteDraft}
                    onChange={(event) => setNoteDraft(event.target.value)}
                    placeholder="Add preferences, allergies or visit details."
                    className="field-control resize-none"
                  />
                </CardContent>
                <CardFooter>
                  <p className="text-xs text-charcoal/45">Notes are saved to this client record.</p>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setNoteDraft(noteValue)}
                      disabled={!noteDirty}
                    >
                      Reset
                    </Button>
                    <Button size="sm" leftIcon={Check} onClick={saveNote} disabled={!noteDirty}>
                      Save notes
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="overflow-hidden">
                <CardHeader title="Profile" description="Key details at a glance." />
                <CardContent>
                  <dl className="space-y-4">
                    <DetailRow icon={Heart} label="Favorite service" value={client.favoriteService} />
                    <DetailRow icon={Wallet} label="Lifetime spend" value={formatCurrency(client.totalSpent)} />
                    <DetailRow icon={CalendarCheck2} label="Total visits" value={client.visits} />
                    <DetailRow icon={CalendarDays} label="Joined" value={formatDate(`${client.joined}T12:00:00`)} />
                    <DetailRow icon={Mail} label="Email" value={client.email} />
                    <DetailRow icon={Phone} label="Phone" value={client.phone} />
                  </dl>
                </CardContent>
              </Card>

              <Card className="overflow-hidden">
                <CardHeader
                  title="Recent payments"
                  description="Latest invoices for this client."
                  action={<Receipt className="h-4 w-4 text-burgundy/70" />}
                />
                {payments.length ? (
                  <div className="divide-y divide-charcoal/5">
                    {payments.map((payment) => (
                      <div key={payment.id} className="flex items-center justify-between gap-3 px-6 py-4">
                        <div className="min-w-0">
                          <p className="text-sm text-charcoal">{payment.invoice}</p>
                          <p className="mt-1 truncate text-xs text-charcoal/50">
                            {payment.service} · {formatDate(`${payment.date}T12:00:00`)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-charcoal">
                            {formatCurrency(payment.amount)}
                          </p>
                          <div className="mt-1">
                            <StatusBadge status={payment.status} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <CardContent>
                    <EmptyState
                      icon={Receipt}
                      title="No payments yet"
                      description="Payments recorded for this client will appear here."
                      className="min-h-[180px]"
                    />
                  </CardContent>
                )}
              </Card>

              {assignedServices.length > 0 && (
                <Card className="overflow-hidden">
                  <CardHeader title="Services" description="Matched to this client's favorite." />
                  <CardContent className="space-y-3">
                    {assignedServices.map((service) => (
                      <div
                        key={service.id}
                        className="flex items-center justify-between gap-3 rounded-card border border-charcoal/10 bg-ivory/50 p-4"
                      >
                        <div>
                          <p className="text-sm text-charcoal">{service.name}</p>
                          <p className="mt-1 text-xs text-charcoal/50">{service.duration}</p>
                        </div>
                        <span className="font-medium text-burgundy">{formatCurrency(service.price)}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
