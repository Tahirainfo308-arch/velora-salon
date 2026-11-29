import { Link } from '@/lib/router'
import {
  ArrowRight,
  CalendarDays,
  Check,
  CreditCard,
  LayoutDashboard,
  Scissors,
  Search,
  Users,
} from '@/components/common/Icon'
import { Avatar, Badge, Button } from '@/components/common'
import Reveal from '@/components/landing/Reveal'
import SectionIntro from '@/components/landing/SectionIntro'
import { platformHighlights } from '@/data/landing'
import { recentAppointments } from '@/data/dashboard'

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Overview', active: true },
  { icon: CalendarDays, label: 'Calendar' },
  { icon: Users, label: 'Clients' },
  { icon: Scissors, label: 'Services' },
  { icon: CreditCard, label: 'Payments' },
]

const revenueBars = [42, 58, 49, 72, 64, 88, 76]

function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-panel border border-charcoal/10 bg-white shadow-lift">
      <div className="flex h-10 items-center gap-2 border-b border-charcoal/10 bg-ivory/70 px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-rose" />
        <span className="h-2.5 w-2.5 rounded-full bg-champagne-light" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-200" />
        <div className="ml-4 flex h-6 flex-1 items-center gap-2 rounded-md border border-charcoal/5 bg-white px-3 text-[9px] text-charcoal/35">
          <Search className="h-2.5 w-2.5" />
          velora.app / overview
        </div>
      </div>

      <div className="grid min-h-[430px] grid-cols-[54px_1fr] sm:grid-cols-[130px_1fr]">
        <aside className="border-r border-charcoal/10 bg-white px-2 py-4 sm:px-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-burgundy font-display text-[10px] text-ivory">
              V
            </span>
            <span className="hidden font-display text-[10px] tracking-[0.14em] text-charcoal sm:block">
              VELORA
            </span>
          </div>
          <div className="mt-6 space-y-1">
            {sidebarItems.map(({ icon: Icon, label, active }) => (
              <div
                key={label}
                className={`flex items-center gap-2.5 rounded-[8px] px-2 py-2 text-[10px] ${
                  active ? 'bg-burgundy text-ivory' : 'text-charcoal/45'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden truncate sm:block">{label}</span>
              </div>
            ))}
          </div>
        </aside>

        <div className="min-w-0 bg-ivory/30 p-3 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[9px] uppercase tracking-[0.16em] text-charcoal/35">Good morning, Avery</p>
              <p className="mt-1 font-display text-lg text-charcoal sm:text-xl">Salon overview</p>
            </div>
            <span className="rounded-full bg-burgundy px-3 py-1 text-[9px] text-ivory">Today</span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: 'Revenue', value: '$18.4k' },
              { label: 'Bookings', value: '248' },
              { label: 'Clients', value: '1.2k' },
            ].map((item) => (
              <div key={item.label} className="rounded-[10px] border border-charcoal/10 bg-white px-3 py-3">
                <p className="truncate text-[9px] text-charcoal/40">{item.label}</p>
                <p className="mt-1 font-display text-base text-charcoal sm:text-lg">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-[10px] border border-charcoal/10 bg-white px-3 py-3 sm:px-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[10px] font-medium text-charcoal">Revenue rhythm</p>
              <span className="text-[9px] text-champagne-dark">+12.4%</span>
            </div>
            <div className="mt-3 flex h-20 items-end gap-1.5 sm:gap-2">
              {revenueBars.map((height, index) => (
                <div key={index} className="flex flex-1 items-end">
                  <div
                    className={`w-full rounded-t-[4px] ${index === 5 ? 'bg-champagne' : 'bg-burgundy/15'}`}
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 rounded-[10px] border border-charcoal/10 bg-white px-3 py-3 sm:px-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-medium text-charcoal">Upcoming appointments</p>
              <span className="text-[9px] text-charcoal/35">View all</span>
            </div>
            <div className="mt-2 space-y-1.5">
              {recentAppointments.slice(0, 3).map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center gap-2 rounded-[8px] bg-ivory/60 px-2 py-1.5"
                >
                  <Avatar name={appointment.client} size="xs" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[9px] font-medium text-charcoal">{appointment.client}</p>
                    <p className="truncate text-[8px] text-charcoal/40">{appointment.service}</p>
                  </div>
                  <span className="shrink-0 text-[8px] text-charcoal/45">{appointment.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PlatformSection() {
  return (
    <section id="platform" className="bg-white py-20 sm:py-24">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <SectionIntro
            eyebrow="The platform"
            title="All of your salon, in one beautiful place."
            description="VELORA brings the daily rhythm of your business into focus — from the first booking to the final reconciliation."
          />
          <ul className="mt-9 grid gap-3">
            {platformHighlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose/60 text-burgundy">
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-sm leading-relaxed text-charcoal/65">{highlight}</span>
              </li>
            ))}
          </ul>
          <Button as={Link} to="/admin" className="mt-9" rightIcon={ArrowRight}>
            Explore the dashboard
          </Button>
        </div>

        <Reveal delay={0.12} className="relative">
          <div className="absolute -right-4 top-12 z-10 hidden items-center gap-2 rounded-card border border-charcoal/10 bg-white px-4 py-3 shadow-lift xl:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-[11px] font-medium text-charcoal/70">Live calendar sync</span>
          </div>
          <DashboardMockup />
          <div className="absolute -bottom-6 right-8 z-10 hidden xl:block">
            <Badge tone="gold" dot className="bg-white shadow-lift">
              Payments reconciled
            </Badge>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
