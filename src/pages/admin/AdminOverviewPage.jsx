import { Link } from 'react-router-dom'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ArrowUpRight, ChevronRight, Download } from 'lucide-react'
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  PageHeader,
  Table,
} from '@/components/common'
import {
  dashboardStats,
  recentAppointments,
  revenueData,
  serviceMix,
  staffPerformance,
} from '@/data/dashboard'
import { formatCurrency } from '@/utils/formatters'

const statusTones = {
  Confirmed: 'success',
  'Checked in': 'gold',
  Pending: 'warning',
}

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
    render: (row) => <Badge tone={statusTones[row.status] || 'neutral'} dot>{row.status}</Badge>,
  },
]

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-control border border-charcoal/10 bg-white px-3 py-2 shadow-lift">
      <p className="text-[11px] uppercase tracking-[0.12em] text-charcoal/40">{label}</p>
      {payload.map((item) => (
        <p key={item.dataKey} className="mt-1 text-sm font-medium text-charcoal">
          {item.name}: {formatCurrency(item.value)}
        </p>
      ))}
    </div>
  )
}

export default function AdminOverviewPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Dashboard"
        title="Good morning, Avery"
        description="Here is the quiet pulse of your salon today — bookings, revenue and the people behind it."
        actions={
          <>
            <Button variant="outline" leftIcon={Download}>
              Export
            </Button>
            <Button as={Link} to="/book" rightIcon={ArrowUpRight}>
              Open booking
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <Card key={stat.label} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-charcoal/45">{stat.label}</p>
                <p className="mt-3 font-display text-3xl text-charcoal">{stat.value}</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                <stat.icon className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-charcoal/10 pt-4 text-xs">
              <span className="font-medium text-emerald-700">{stat.change}</span>
              <span className="text-charcoal/40">{stat.note}</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader
            title="Revenue rhythm"
            description="Actual revenue against monthly target"
            action={<Badge tone="gold">Last 7 months</Badge>}
          />
          <CardContent className="h-[300px] px-3 sm:px-5">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 12, bottom: 0, left: -12 }}>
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
          <CardHeader title="Service mix" description="Share of booked services" />
          <CardContent>
            <div className="relative h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={serviceMix} dataKey="value" nameKey="name" innerRadius={62} outerRadius={88} paddingAngle={3} stroke="none">
                    {serviceMix.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-display text-2xl text-charcoal">100%</p>
                <p className="text-[10px] uppercase tracking-[0.14em] text-charcoal/40">Services</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {serviceMix.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2 text-xs text-charcoal/60">
                  <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
                  {entry.name}
                  <span className="ml-auto font-medium text-charcoal">{entry.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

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
          <Table columns={appointmentColumns} data={recentAppointments} dense />
        </Card>

        <Card>
          <CardHeader title="Team performance" description="Bookings by team member" />
          <CardContent className="h-[260px] px-3 sm:px-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={staffPerformance} margin={{ top: 10, right: 8, bottom: 0, left: -20 }}>
                <CartesianGrid stroke="#272323" strokeOpacity={0.08} vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.5, fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#272323', opacity: 0.5, fontSize: 11 }} />
                <Tooltip cursor={{ fill: '#F8F4EE' }} />
                <Bar dataKey="bookings" name="Bookings" fill="#542536" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
