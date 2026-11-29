import { useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from '@/lib/router'
import { AnimatePresence, motion } from '@/components/common/Motion'
import {
  Bell,
  ChevronRight,
  CircleHelp,
  LogOut,
  Menu,
  Search,
  Settings,
  UserRound,
  X,
} from '@/components/common/Icon'
import { Avatar, Badge, Button, Dropdown } from '@/components/common'
import {
  adminAppointments,
  adminClients,
  adminPayments,
  adminServices,
  adminStaff,
  dashboardNotifications,
} from '@/data/admin'
import { useClickOutside } from '@/hooks/useClickOutside'
import { cn } from '@/utils/cn'

const routeLabels = {
  admin: 'Overview',
  appointments: 'Appointments',
  calendar: 'Calendar',
  clients: 'Clients',
  staff: 'Staff',
  services: 'Services',
  payments: 'Payments',
  expenses: 'Expenses',
  reports: 'Reports',
  settings: 'Settings',
}

export default function AdminTopbar({ onMenuClick }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const searchRef = useRef(null)
  const mobileSearchRef = useRef(null)

  useClickOutside(searchRef, () => setSearchOpen(false), searchOpen)
  useClickOutside(mobileSearchRef, () => setMobileSearchOpen(false), mobileSearchOpen)

  const searchIndex = useMemo(
    () => [
      ...adminClients.map((item) => ({
        id: item.id,
        label: item.name,
        detail: `${item.id} · Client`,
        path: `/admin/clients/${item.id}`,
      })),
      ...adminAppointments.map((item) => ({
        id: item.id,
        label: item.client,
        detail: `${item.id} · ${item.service}`,
        path: `/admin/appointments?q=${encodeURIComponent(item.client)}`,
      })),
      ...adminStaff.map((item) => ({
        id: item.id,
        label: item.name,
        detail: `${item.role} · Staff`,
        path: `/admin/staff/${item.id}`,
      })),
      ...adminServices.map((item) => ({
        id: item.id,
        label: item.name,
        detail: `${item.category} · Service`,
        path: `/admin/services?q=${encodeURIComponent(item.name)}`,
      })),
      ...adminPayments.map((item) => ({
        id: item.id,
        label: item.client,
        detail: `${item.id} · ${item.invoice} · Payment`,
        path: `/admin/payments?q=${encodeURIComponent(item.client)}`,
      })),
    ],
    [],
  )

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    return searchIndex
      .filter(
        (item) =>
          item.label.toLowerCase().includes(term) || item.detail.toLowerCase().includes(term),
      )
      .slice(0, 6)
  }, [query, searchIndex])

  const pathParts = location.pathname.split('/').filter(Boolean)

  const notificationItems = dashboardNotifications.map((item) => ({
    label: `${item.title} · ${item.time}`,
    icon: Bell,
    onClick: () => navigate('/admin/appointments'),
  }))

  const accountItems = [
    { label: 'My profile', icon: UserRound, onClick: () => navigate('/admin/settings') },
    { label: 'Workspace settings', icon: Settings, onClick: () => navigate('/admin/settings') },
    { divider: true },
    { label: 'Sign out', icon: LogOut, onClick: () => navigate('/login') },
  ]

  const handleSelect = (path) => {
    navigate(path)
    setQuery('')
    setSearchOpen(false)
    setMobileSearchOpen(false)
  }

  const renderResults = (compact = false) => {
    if (!query.trim()) return null
    return (
      <div
        className={cn(
          'absolute z-50 mt-2 w-full overflow-hidden rounded-card border border-charcoal/10 bg-white shadow-lift',
          compact && 'relative mt-2',
        )}
      >
        {results.length ? (
          results.map((item) => (
            <button
              key={`${item.path}-${item.id}`}
              type="button"
              onClick={() => handleSelect(item.path)}
              className="flex w-full items-center justify-between gap-4 border-b border-charcoal/5 px-4 py-3 text-left last:border-b-0 hover:bg-ivory/70"
            >
              <span>
                <span className="block text-sm font-medium text-charcoal">{item.label}</span>
                <span className="mt-0.5 block text-xs text-charcoal/45">{item.detail}</span>
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-charcoal/35" />
            </button>
          ))
        ) : (
          <p className="px-4 py-4 text-sm text-charcoal/50">No matches found.</p>
        )}
      </div>
    )
  }

  return (
    <header className="sticky top-0 z-30 border-b border-charcoal/10 bg-ivory/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center gap-3 px-4 sm:px-6 lg:gap-5 lg:px-8">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-2 text-xs lg:flex">
          <Link to="/admin" className="whitespace-nowrap text-charcoal/45 hover:text-burgundy">
            Dashboard
          </Link>
          {pathParts.map((part, index) => (
            <span key={`${part}-${index}`} className="flex items-center gap-2">
              <ChevronRight className="h-3 w-3 text-charcoal/30" />
              <span
                className={cn(
                  'whitespace-nowrap',
                  index === pathParts.length - 1 ? 'font-medium text-charcoal' : 'text-charcoal/45',
                )}
              >
                {routeLabels[part] || part}
              </span>
            </span>
          ))}
        </nav>

        <div ref={searchRef} className="relative ml-auto hidden w-full max-w-xs sm:block lg:ml-0">
          <div className="flex items-center gap-3 rounded-control border border-charcoal/10 bg-white px-4 py-2.5">
            <Search className="h-4 w-4 text-charcoal/35" />
            <input
              type="search"
              aria-label="Search dashboard"
              placeholder="Search clients, appointments…"
              value={query}
              onFocus={() => setSearchOpen(true)}
              onChange={(event) => {
                setQuery(event.target.value)
                setSearchOpen(true)
              }}
              className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal/35 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setSearchOpen(false)
                }}
                aria-label="Clear search"
                className="text-charcoal/35 hover:text-charcoal"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          {searchOpen && renderResults()}
        </div>

        <div className="ml-auto flex items-center justify-end gap-2 sm:ml-0 sm:gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Search"
            onClick={() => setMobileSearchOpen((value) => !value)}
            className="sm:hidden"
          >
            <Search className="h-4 w-4" />
          </Button>
          <Badge tone="gold" dot className="hidden xl:inline-flex">
            Open
          </Badge>
          <Dropdown
            items={notificationItems}
            trigger={
              <span className="relative flex h-10 w-10 items-center justify-center text-charcoal/55">
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-burgundy ring-2 ring-ivory" />
              </span>
            }
          />
          <Link
            to="/faq"
            aria-label="Help"
            className="hidden h-10 w-10 items-center justify-center rounded-control border border-charcoal/10 bg-white text-charcoal/55 transition-colors hover:border-champagne/50 hover:text-charcoal sm:flex"
          >
            <CircleHelp className="h-4 w-4" />
          </Link>
          <Dropdown
            items={accountItems}
            trigger={
              <span className="flex items-center gap-2 pr-1">
                <Avatar name="Avery Stone" size="xs" />
                <span className="hidden text-left xl:block">
                  <span className="block text-xs font-medium leading-tight text-charcoal">Avery Stone</span>
                  <span className="block text-[10px] leading-tight text-charcoal/45">Owner</span>
                </span>
              </span>
            }
          />
        </div>
      </div>

      <AnimatePresence>
        {mobileSearchOpen && (
          <motion.div
            ref={mobileSearchRef}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-charcoal/10 bg-white px-4 sm:hidden"
          >
            <div className="relative py-3">
              <div className="flex items-center gap-3 rounded-control border border-charcoal/10 bg-ivory px-4 py-2.5">
                <Search className="h-4 w-4 text-charcoal/35" />
                <input
                  type="search"
                  aria-label="Search dashboard"
                  placeholder="Search clients, appointments…"
                  value={query}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setSearchOpen(true)
                  }}
                  className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal/35 focus:outline-none"
                />
              </div>
              {renderResults(true)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
