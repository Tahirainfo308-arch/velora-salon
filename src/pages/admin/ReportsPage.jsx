import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from '@/components/common/Chart'
import { CalendarRange, Download, TrendingUp, Users } from '@/components/common/Icon'
import { Button, Card, CardContent, CardHeader, Input } from '@/components/common'
import { AdminPageHeader, FilterSelect } from '@/components/admin/AdminUi'
import { bookingTrends, popularServices, retentionData } from '@/data/admin'
import { revenueData, serviceMix, staffPerformance } from '@/data/dashboard'
import { downloadCsv } from '@/utils/csv'
import { formatCurrency } from '@/utils/formatters'

const RANGE_OPTIONS = [
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
  { value: 'custom', label: 'Custom range' },
]

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function sliceByRange(data, range, customStart, customEnd) {
  if (range === 'custom') {
    const start = customStart ? customStart.slice(0, 7) : ''
    const end = customEnd ? customEnd.slice(0, 7) : ''
    return data.filter((item) => {
      const month = MONTH_LABELS.indexOf(item.month)
      if (month < 0) return false
      const period = `2026-${String(month + 1).padStart(2, '0')}`
      return (!start || period >= start) && (!end || period <= end)
    })
  }
  const count = range === '7' ? 3 : range === '30' ? 4 : 6
  return data.slice(-count)
}

function ChartTooltip({ active, payload, label, currencyKeys = [] }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-control border border-charcoal/10 bg-white px-3 py-2 shadow-lift">
      <p className="text-[11px] uppercase tracking-[0.12em] text-charcoal/40">{label}</p>
      {payload.map((item) => (
        <p key={item.dataKey || item.name} className="mt-1 text-sm font-medium text-charcoal">
          {item.name}: {currencyKeys.includes(item.dataKey) ? formatCurrency(item.value) : item.value}
        </p>
      ))}
    </div>
  )
}

export default function ReportsPage() {
  const [range, setRange] = useState('30')
  const [customStart, setCustomStart] = useState('2026-11-01')
  const [customEnd, setCustomEnd] = useState('2026-11-27')

  const revenue = useMemo(
    () => sliceByRange(revenueData, range, customStart, customEnd),
    [range, customStart, customEnd],
  )
  const bookings = useMemo(
    () => sliceByRange(bookingTrends, range, customStart, customEnd),
    [range, customStart, customEnd],
  )
  const retention = useMemo(
    () => sliceByRange(retentionData, range, customStart, customEnd),
    [range, customStart, customEnd],
  )
  const services = useMemo(() => popularServices.map((item) => ({ ...item })), [])
  const staff = useMemo(() => staffPerformance.map((item) => ({ ...item })), [])

  const totals = useMemo(() => {
    const totalRevenue = revenue.reduce((sum, item) => sum + Number(item.revenue || 0), 0)
    const totalBookings = bookings.reduce((sum, item) => sum + Number(item.bookings || 0), 0)
    const totalRetained = retention.reduce((sum, item) => sum + Number(item.retained || 0), 0)
    const avgBooking = totalBookings ? totalRevenue / totalBookings : 0
    return { totalRevenue, totalBookings, totalRetained, avgBooking }
  }, [revenue, bookings, retention])

  const reportRows = useMemo(
    () =>
      revenue.map((item, index) => ({
        Period: item.month,
        Revenue: item.revenue,
        Target: item.target,
        Bookings: bookings[index]?.bookings ?? '',
        Completed: bookings[index]?.completed ?? '',
        Retained: retention[index]?.retained ?? '',
        NewClients: retention[index]?.new ?? '',
      })),
    [revenue, bookings, retention],
  )

  const exportReport = () => {
    const rows = [
      ...reportRows,
      ...services.map((item) => ({
        Period: 'Service',
        Revenue: item.revenue,
        Target: '',
        Bookings: item.bookings,
        Completed: '',
        Retained: '',
        NewClients: item.name,
      })),
      ...staff.map((item) => ({
        Period: 'Staff',
        Revenue: item.revenue,
        Target: '',
        Bookings: item.bookings,
        Completed: '',
        Retained: '',
        NewClients: item.name,
      })),
    ]
    downloadCsv(rows, `velora-report-${range === 'custom' ? `${customStart}-to-${customEnd}` : `${range}-days`}.csv`)
  }

  const kpis = [
    { label: 'Revenue', value: formatCurrency(totals.totalRevenue), icon: TrendingUp },
    { label: 'Bookings', value: totals.totalBookings, icon: CalendarRange },
    { label: 'Retained clients', value: totals.totalRetained, icon: Users },
    { label: 'Avg. booking value', value: formatCurrency(totals.avgBooking), icon: TrendingUp },
  ]

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Admin / Reports"
        title="Reports & analytics"
        description="Track revenue, bookings, service demand and team performance across the salon."
        actions={
          <>
            <FilterSelect label="Date range" value={range} onChange={setRange} options={RANGE_OPTIONS} className="w-[160px]" />
            <Button variant="outline" leftIcon={Download} onClick={exportReport}>
              Export CSV
            </Button>
          </>
        }
      />

      {range === 'custom' && (
        <Card className="p-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:max-w-xl">
            <Input label="Start date" type="date" value={customStart} onChange={(event) => setCustomStart(event.target.value)} />
            <Input label="End date" type="date" value={customEnd} onChange={(event) => setCustomEnd(event.target.value)} />
          </div>
          <p className="mt-3 text-xs text-charcoal/45">Custom ranges update the export name and reflect the selected reporting window.</p>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => {
          const Icon = item.icon
          return (
            <Card key={item.label} className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-charcoal/45">{item.label}</p>
                  <p className="mt-3 font-display text-3xl text-charcoal">{item.value}</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader title="Revenue report" description="Actual revenue against target" />
          <CardContent className="h-[320px] px-3 sm:px-5">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue} margin={{ top: 10, right: 12, bottom: 0, left: -12 }}>
                <CartesianGrid stroke="#272323" strokeOpacity={0.08} vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.45, fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.45, fontSize: 11 }} tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip content={<ChartTooltip currencyKeys={['revenue', 'target']} />} />
                <Area type="monotone" dataKey="target" name="Target" stroke="#FEEC41" strokeDasharray="5 5" fill="transparent" strokeWidth={2} />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#760031" fill="#FFE3E1" fillOpacity={0.45} strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Service popularity" description="Share of bookings by category" />
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={serviceMix} dataKey="value" nameKey="name" innerRadius={70} outerRadius={105} paddingAngle={4}>
                  {serviceMix.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 flex flex-wrap justify-center gap-3 text-xs text-charcoal/60">
              {serviceMix.map((item) => (
                <span key={item.name} className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Booking trends" description="Booked versus completed appointments" />
          <CardContent className="h-[320px] px-3 sm:px-5">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bookings} margin={{ top: 10, right: 12, bottom: 0, left: -12 }}>
                <CartesianGrid stroke="#272323" strokeOpacity={0.08} vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.45, fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.45, fontSize: 11 }} />
                <Tooltip content={<ChartTooltip />} />
                <Line type="monotone" dataKey="bookings" name="Bookings" stroke="#760031" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="completed" name="Completed" stroke="#FEEC41" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Customer retention" description="Retained versus new clients" />
          <CardContent className="h-[320px] px-3 sm:px-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={retention} margin={{ top: 10, right: 12, bottom: 0, left: -12 }}>
                <CartesianGrid stroke="#272323" strokeOpacity={0.08} vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.45, fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.45, fontSize: 11 }} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="retained" name="Retained" fill="#760031" radius={[6, 6, 0, 0]} />
                <Bar dataKey="new" name="New" fill="#FEEC41" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Popular services" description="Bookings and revenue by service" />
          <CardContent className="h-[320px] px-3 sm:px-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={services} layout="vertical" margin={{ top: 10, right: 12, bottom: 0, left: 20 }}>
                <CartesianGrid stroke="#272323" strokeOpacity={0.08} horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.45, fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={130} axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.6, fontSize: 11 }} />
                <Tooltip content={<ChartTooltip currencyKeys={['revenue']} />} />
                <Bar dataKey="bookings" name="Bookings" fill="#760031" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Staff performance" description="Revenue contribution by team member" />
          <CardContent className="h-[320px] px-3 sm:px-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={staff} margin={{ top: 10, right: 12, bottom: 0, left: -12 }}>
                <CartesianGrid stroke="#272323" strokeOpacity={0.08} vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.45, fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.45, fontSize: 11 }} tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip content={<ChartTooltip currencyKeys={['revenue']} />} />
                <Bar dataKey="revenue" name="Revenue" fill="#FEEC41" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
