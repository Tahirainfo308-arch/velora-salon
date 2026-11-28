import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  CreditCard,
  Download,
  Inbox,
  Sparkles,
  TrendingUp,
  UserRound,
  Users,
} from 'lucide-react'
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  EmptyState,
  Table,
} from '@/components/common'
import { AdminPageHeader, FilterSelect, Pagination, StatusBadge } from '@/components/admin/AdminUi'
import {
  adminAppointments,
  appointmentStats,
  popularServices,
  recentActivity,
  upcomingAppointments,
} from '@/data/admin'
import { revenueData, staffPerformance } from '@/data/dashboard'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { downloadCsv } from '@/utils/csv'
import { cn } from '@/utils/cn'

const PAGE_SIZE = 3

const ranges = {
  today: {
    label: 'Today',
    kpis: [
      { label: 'Total Revenue', value: '$3,240', change: '+9.4%', note: 'vs. yesterday', icon: CreditCard },
      { label: 'Total Appointments', value: '18', change: '+3', note: 'today', icon: CalendarDays },
      { label: 'Active Clients', value: '42', change: '+12%', note: 'this week', icon: Users },
      { label: 'Average Booking Value', value: '$180', change: '+6.1%', note: 'vs. yesterday', icon: TrendingUp },
    ],
    revenue: revenueData.slice(-4),
    stats: appointmentStats.slice(0, 4),
    appointments: adminAppointments.filter((item) => item.date === '2026-11-27'),
  },
  '7-days': {
    label: 'Last 7 days',
    kpis: [
      { label: 'Total Revenue', value: '$12,860', change: '+11.2%', note: 'vs. last week', icon: CreditCard },
      { label: 'Total Appointments', value: '112', change: '+8', note: 'this week', icon: CalendarDays },
      { label: 'Active Clients', value: '186', change: '+14%', note: 'this week', icon: Users },
      { label: 'Average Booking Value', value: '$115', change: '+4.8%', note: 'vs. last week', icon: TrendingUp },
    ],
    revenue: revenueData.slice(-5),
    stats: appointmentStats,
    appointments: adminAppointments.filter((item) => item.date >= '2026-11-21'),
  },
  '30-days': {
    label: 'Last 30 days',
    kpis: [
      { label: 'Total Revenue', value: '$18,420', change: '+12.4%', note: 'vs. last month', icon: CreditCard },
      { label: 'Total Appointments', value: '248', change: '+8.2%', note: 'this month', icon: CalendarDays },
      { label: 'Active Clients', value: '1,284', change: '+5.7%', note: 'returning 68%', icon: Users },
      { label: 'Average Booking Value', value: '$74', change: '+3.2%', note: 'vs. last month', icon: TrendingUp },
    ],
    revenue: revenueData,
    stats: appointmentStats,
    appointments: adminAppointments,
  },
  'next-month': {
    label: 'Next month',
    kpis: [
      { label: 'Total Revenue', value: '$0', change: '—', note: 'no bookings yet', icon: CreditCard },
      { label: 'Total Appointments', value: '0', change: '—', note: 'not scheduled', icon: CalendarDays },
      { label: 'Active Clients', value: '0', change: '—', note: 'no activity', icon: Users },
      { label: 'Average Booking Value', value: '$0', change: '—', note: 'no data', icon: TrendingUp },
    ],
    revenue: [],
    stats: [],
    appointments: [],
  },
}

const rangeOptions = Object.entries(ranges).map(([value, range]) => ({
  value,
  label: range.label,
}))

const appointmentColumns = [
  {
    header: 'Client',
    accessor: 'client',
    render: (row) => (
      <div className="flex items-center gap-3">
        <Avatar name={row.client} size="sm" />
        <div>
          <p className="font-medium text-charcoal">{row.client}</p>
          <p className="mt-0.5 text-xs text-charcoal/40">{row.id}</p>
        </div>
      </div>
    ),
  },
  { header: 'Service', accessor: 'service' },
  { header: 'Team', accessor: 'staff' },
  { header: 'Time', accessor: 'time' },
  {
    header: 'Status',
    accessor: 'status',
    render: (row) => <StatusBadge status={row.status} />,
  },
]

const activityIcons = {
  calendar: CalendarDays,
  payment: CreditCard,
  user: UserRound,
  sparkles: Sparkles,
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-control border border-charcoal/10 bg-white px-3 py-2 shadow-lift">
      <p className="text-[11px] uppercase tracking-[0.12em] text-charcoal/40">{label}</p>
      {payload.map((item) => (
        <p key={item.dataKey} className="mt-1 text-sm font-medium text-charcoal">
          {item.name}: {item.dataKey === 'revenue' ? formatCurrency(item.value) : item.value}
        </p>
      ))}
    </div>
  )
}

function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded bg-charcoal/10', className)} />
}

export default function AdminOverviewPage() {
  const [range, setRange] = useState('today')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const activeRange = ranges[range]

  useEffect(() => {
    setLoading(true)
    setPage(1)
    const timeout = window.setTimeout(() => setLoading(false), 650)
    return () => window.clearTimeout(timeout)
  }, [range])

  const paginatedAppointments = activeRange.appointments.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  )

  const handleExport = () => {
    downloadCsv(
      activeRange.appointments.map((item) => ({
        id: item.id,
        client: item.client,
        service: item.service,
        staff: item.staff,
        date: item.date,
        time: item.time,
        status: item.status,
        price: item.price,
      })),
      `velora-appointments-${range}.csv`,
    )
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Dashboard overview"
        title="Good morning, Avery"
        description="Here is the quiet pulse of your salon today — bookings, revenue and the people behind it."
        actions={
          <>
            <FilterSelect
              label="Date range"
              value={range}
              onChange={setRange}
              options={rangeOptions}
              className="w-[140px]"
            />
            <Button variant="outline" leftIcon={Download} onClick={handleExport}>
              Export
            </Button>
            <Button as={Link} to="/book" rightIcon={ArrowUpRight}>
              Open booking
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
                <Skeleton className="h-9 w-32" />
                <Skeleton className="h-3 w-40" />
              </Card>
            ))}
          </div>
          <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
            <Card className="h-[360px] p-6">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="mt-6 h-[260px] w-full" />
            </Card>
            <Card className="h-[360px] p-6">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="mt-6 h-[260px] w-full" />
            </Card>
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {activeRange.kpis.map((stat) => {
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
                  <div className="mt-5 flex items-center gap-2 border-t border-charcoal/10 pt-4 text-xs">
                    <span className="font-medium text-emerald-700">{stat.change}</span>
                    <span className="text-charcoal/40">{stat.note}</span>
                  </div>
                </Card>
              )
            })}
          </div>

          {activeRange.revenue.length ? (
            <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
              <Card>
                <CardHeader
                  title="Revenue analytics"
                  description={`Actual revenue against target · ${activeRange.label}`}
                  action={<Badge tone="gold">{activeRange.label}</Badge>}
                />
                <CardContent className="h-[300px] px-3 sm:px-5">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={activeRange.revenue} margin={{ top: 10, right: 12, bottom: 0, left: -12 }}>
                      <CartesianGrid stroke="#272323" strokeOpacity={0.08} vertical={false} />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.45, fontSize: 11 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.45, fontSize: 11 }} tickFormatter={(value) => `$${value / 1000}k`} />
                      <Tooltip content={<ChartTooltip />} cursor={{ stroke: '#C6A477', strokeDasharray: '4 4' }} />
                      <Area type="monotone" dataKey="target" name="Target" stroke="#C6A477" strokeDasharray="5 5" fill="transparent" strokeWidth={2} />
                      <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#542536" fill="#E8D5D2" fillOpacity={0.45} strokeWidth={2.5} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader
                  title="Appointment statistics"
                  description="Booked versus completed visits"
                />
                <CardContent className="h-[300px] px-3 sm:px-5">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activeRange.stats} margin={{ top: 10, right: 8, bottom: 0, left: -20 }}>
                      <CartesianGrid stroke="#272323" strokeOpacity={0.08} vertical={false} />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.5, fontSize: 11 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.5, fontSize: 11 }} />
                      <Tooltip content={<ChartTooltip />} cursor={{ fill: '#F8F4EE' }} />
                      <Bar dataKey="appointments" name="Booked" fill="#542536" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="completed" name="Completed" fill="#C6A477" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          ) : (
            <EmptyState
              icon={Inbox}
              title="No analytics for this period"
              description="There are no bookings scheduled for next month yet. Choose another date range to see the full dashboard."
              action={
                <Button variant="outline" onClick={() => setRange('30-days')}>
                  View last 30 days
                </Button>
              }
            />
          )}

          <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
            <Card className="overflow-hidden">
              <CardHeader
                title="Today’s appointments"
                description="A quick look at the book"
                action={
                  <Link
                    to="/admin/appointments"
                    className="inline-flex items-center gap-1 text-xs font-medium text-burgundy hover:text-burgundy-dark"
                  >
                    View all <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                }
              />
              {paginatedAppointments.length ? (
                <>
                  <Table columns={appointmentColumns} data={paginatedAppointments} dense />
                  <Pagination
                    page={page}
                    pageCount={Math.ceil(activeRange.appointments.length / PAGE_SIZE)}
                    total={activeRange.appointments.length}
                    pageSize={PAGE_SIZE}
                    onChange={setPage}
                  />
                </>
              ) : (
                <CardContent>
                  <EmptyState
                    icon={CalendarDays}
                    title="No appointments in this range"
                    description="This period is completely open. Try another date filter to see scheduled visits."
                  />
                </CardContent>
              )}
            </Card>

            <Card>
              <CardHeader title="Upcoming appointments" description="Next visits on the calendar" />
              <CardContent className="space-y-3">
                {upcomingAppointments.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-control border border-charcoal/10 bg-ivory/60 p-3"
                  >
                    <Avatar name={item.client} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-charcoal">{item.client}</p>
                      <p className="mt-0.5 truncate text-xs text-charcoal/45">{item.service}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-burgundy">{item.time}</p>
                      <p className="mt-0.5 text-[10px] text-charcoal/40">{formatDate(item.date, { month: 'short', day: 'numeric' })}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            <Card>
              <CardHeader title="Popular services" description="Most booked treatments" />
              <CardContent className="space-y-5">
                {popularServices.map((service) => (
                  <div key={service.name}>
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-medium text-charcoal">{service.name}</span>
                      <span className="text-charcoal/45">{service.bookings} bookings</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ivory">
                      <div
                        style={{ width: `${(service.bookings / 64) * 100}%` }}
                        className="h-full rounded-full bg-burgundy"
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader title="Staff performance" description="Bookings by team member" />
              <CardContent className="h-[260px] px-3 sm:px-5">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={staffPerformance} margin={{ top: 10, right: 8, bottom: 0, left: -20 }}>
                    <CartesianGrid stroke="#272323" strokeOpacity={0.08} vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.5, fontSize: 11 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.5, fontSize: 11 }} />
                    <Tooltip content={<ChartTooltip />} cursor={{ fill: '#F8F4EE' }} />
                    <Bar dataKey="bookings" name="Bookings" fill="#542536" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader title="Recent activity" description="What happened today" />
              <CardContent className="space-y-4">
                {recentActivity.map((item) => {
                  const Icon = activityIcons[item.icon] || Sparkles
                  return (
                    <div key={item.id} className="flex gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="text-xs leading-relaxed text-charcoal/70">{item.text}</p>
                        <p className="mt-1 text-[10px] text-charcoal/40">{item.time}</p>
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
