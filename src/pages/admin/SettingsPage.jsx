import { useEffect, useState } from 'react'
import { Bell, Building2, Clock3, Palette, Save, Shield, Store } from '@/components/common/Icon'
import { Button, Card, CardContent, CardHeader, Input, Select } from '@/components/common'
import { AdminPageHeader } from '@/components/admin/AdminUi'
import { businessHours, salonSettings } from '@/data/admin'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { cn } from '@/utils/cn'

const SETTINGS_KEY = 'velora-admin-settings'
const HOURS_KEY = 'velora-admin-hours'

const TABS = [
  { id: 'profile', label: 'Salon profile', icon: Store },
  { id: 'business', label: 'Business info', icon: Building2 },
  { id: 'hours', label: 'Opening hours', icon: Clock3 },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'account', label: 'Account', icon: Shield },
]

function Toggle({ label, description, checked, onChange }) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-control border border-charcoal/10 bg-ivory/40 px-4 py-4">
      <div>
        <p className="text-sm font-medium text-charcoal">{label}</p>
        {description && <p className="mt-1 text-xs text-charcoal/50">{description}</p>}
      </div>
      <span className={cn('relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors', checked ? 'bg-burgundy' : 'bg-charcoal/20')}>
        <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
        <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform', checked ? 'translate-x-5' : 'translate-x-0.5')} />
      </span>
    </label>
  )
}

export default function SettingsPage() {
  const [settings, setSettings] = useLocalStorage(SETTINGS_KEY, salonSettings)
  const [hours, setHours] = useLocalStorage(HOURS_KEY, businessHours)
  const [tab, setTab] = useState('profile')
  const [saved, setSaved] = useState(false)
  const [account, setAccount] = useState({
    name: settings.ownerName,
    email: settings.email,
    phone: settings.phone,
    password: '',
    confirmPassword: '',
  })
  const [accountError, setAccountError] = useState('')

  useEffect(() => {
    if (!saved) return undefined
    const timeout = window.setTimeout(() => setSaved(false), 2200)
    return () => window.clearTimeout(timeout)
  }, [saved])

  const updateSettings = (field, value) => setSettings((current) => ({ ...current, [field]: value }))
  const updateNested = (group, field, value) =>
    setSettings((current) => ({ ...current, [group]: { ...current[group], [field]: value } }))
  const updateHour = (index, field, value) =>
    setHours((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, [field]: value } : item)))

  const handleSave = (event) => {
    event.preventDefault()
    setAccountError('')
    if (account.password || account.confirmPassword) {
      if (account.password.length < 8) {
        setAccountError('Password must be at least 8 characters.')
        setTab('account')
        return
      }
      if (account.password !== account.confirmPassword) {
        setAccountError('Passwords do not match.')
        setTab('account')
        return
      }
    }
    setSettings((current) => ({
      ...current,
      ownerName: account.name,
      email: account.email,
      phone: account.phone,
    }))
    setSaved(true)
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <AdminPageHeader
        eyebrow="Admin / Settings"
        title="Settings"
        description="Manage your salon profile, business details and workspace preferences."
        actions={
          <Button type="submit" leftIcon={Save}>
            {saved ? 'Saved' : 'Save changes'}
          </Button>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[260px_1fr]">
        <Card className="p-3">
          <nav className="flex gap-2 overflow-x-auto xl:flex-col xl:overflow-visible" aria-label="Settings sections">
            {TABS.map((item) => {
              const Icon = item.icon
              const active = tab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    'inline-flex min-w-max items-center gap-3 rounded-control px-4 py-3 text-left text-sm transition-colors xl:w-full',
                    active ? 'bg-burgundy text-white' : 'text-charcoal/65 hover:bg-ivory hover:text-charcoal',
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              )
            })}
          </nav>
        </Card>

        <div className="space-y-6">
          {saved && (
            <div className="rounded-control border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700" aria-live="polite" role="status">
              Settings saved successfully.
            </div>
          )}

          {tab === 'profile' && (
            <Card>
              <CardHeader title="Salon profile" description="How your salon appears across the platform." />
              <CardContent className="grid gap-5 sm:grid-cols-2">
                <Input label="Salon name" value={settings.salonName} onChange={(event) => updateSettings('salonName', event.target.value)} />
                <Input label="Owner name" value={account.name} onChange={(event) => setAccount((c) => ({ ...c, name: event.target.value }))} />
                <Input label="Email" type="email" value={account.email} onChange={(event) => setAccount((c) => ({ ...c, email: event.target.value }))} />
                <Input label="Phone" value={account.phone} onChange={(event) => setAccount((c) => ({ ...c, phone: event.target.value }))} />
                <div className="sm:col-span-2">
                  <label htmlFor="salon-address" className="field-label">Address</label>
                  <textarea id="salon-address" rows={3} value={settings.address} onChange={(event) => updateSettings('address', event.target.value)} className="field-control resize-none" />
                </div>
              </CardContent>
            </Card>
          )}

          {tab === 'business' && (
            <Card>
              <CardHeader title="Business information" description="Core business details used throughout your workspace." />
              <CardContent className="grid gap-5 sm:grid-cols-2">
                <Select
                  label="Currency"
                  value={settings.currency}
                  onChange={(event) => updateSettings('currency', event.target.value)}
                  options={[
                    { value: 'USD', label: 'USD — US Dollar' },
                    { value: 'EUR', label: 'EUR — Euro' },
                    { value: 'GBP', label: 'GBP — British Pound' },
                  ]}
                />
                <Select
                  label="Timezone"
                  value={settings.timezone}
                  onChange={(event) => updateSettings('timezone', event.target.value)}
                  options={[
                    { value: 'America/Los_Angeles', label: 'Pacific Time (Los Angeles)' },
                    { value: 'America/New_York', label: 'Eastern Time (New York)' },
                    { value: 'Europe/London', label: 'GMT (London)' },
                  ]}
                />
                <Input label="Business email" type="email" value={account.email} onChange={(event) => setAccount((c) => ({ ...c, email: event.target.value }))} />
                <Input label="Business phone" value={account.phone} onChange={(event) => setAccount((c) => ({ ...c, phone: event.target.value }))} />
              </CardContent>
            </Card>
          )}

          {tab === 'hours' && (
            <Card>
              <CardHeader title="Opening hours" description="Set when clients can book appointments." />
              <CardContent className="space-y-4">
                {hours.map((item, index) => (
                  <div key={item.day} className="grid gap-4 rounded-control border border-charcoal/10 bg-ivory/30 p-4 sm:grid-cols-[1.2fr_1fr_1fr_auto] sm:items-end">
                    <div>
                      <p className="text-sm font-medium text-charcoal">{item.day}</p>
                      <p className="mt-1 text-xs text-charcoal/45">{item.closed ? 'Closed' : 'Open for bookings'}</p>
                    </div>
                    <Input label="Open" type="time" value={item.open} disabled={item.closed} onChange={(event) => updateHour(index, 'open', event.target.value)} />
                    <Input label="Close" type="time" value={item.close} disabled={item.closed} onChange={(event) => updateHour(index, 'close', event.target.value)} />
                    <label className="inline-flex items-center gap-2 pb-3 text-sm text-charcoal/70">
                      <input type="checkbox" checked={item.closed} onChange={(event) => updateHour(index, 'closed', event.target.checked)} className="h-4 w-4 accent-burgundy" />
                      Closed
                    </label>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {tab === 'notifications' && (
            <Card>
              <CardHeader title="Notification preferences" description="Choose which updates matter to your team." />
              <CardContent className="space-y-4">
                <Toggle label="New bookings" description="Notify when a client creates a new appointment." checked={settings.notifications.newBooking} onChange={(event) => updateNested('notifications', 'newBooking', event.target.checked)} />
                <Toggle label="Cancellations" description="Alert the team when an appointment is cancelled." checked={settings.notifications.cancellation} onChange={(event) => updateNested('notifications', 'cancellation', event.target.checked)} />
                <Toggle label="Low stock alerts" description="Get notified when product inventory is running low." checked={settings.notifications.lowStock} onChange={(event) => updateNested('notifications', 'lowStock', event.target.checked)} />
                <Toggle label="Weekly report" description="Receive a weekly performance summary by email." checked={settings.notifications.weeklyReport} onChange={(event) => updateNested('notifications', 'weeklyReport', event.target.checked)} />
              </CardContent>
            </Card>
          )}

          {tab === 'appearance' && (
            <Card>
              <CardHeader title="Appearance preferences" description="Set workspace preferences for your team." />
              <CardContent className="grid gap-5 sm:grid-cols-2">
                <Select
                  label="Interface density"
                  value={settings.appearance.density}
                  onChange={(event) => updateNested('appearance', 'density', event.target.value)}
                  options={[
                    { value: 'Comfortable', label: 'Comfortable' },
                    { value: 'Compact', label: 'Compact' },
                  ]}
                />
                <Select
                  label="Theme"
                  value={settings.appearance.theme}
                  onChange={(event) => updateNested('appearance', 'theme', event.target.value)}
                  options={[
                    { value: 'Ivory', label: 'Ivory' },
                    { value: 'Light', label: 'Light' },
                  ]}
                />
                <div className="sm:col-span-2 rounded-control border border-charcoal/10 bg-ivory/40 p-4">
                  <p className="text-sm font-medium text-charcoal">Workspace layout</p>
                  <p className="mt-1 text-xs text-charcoal/50">Theme: {settings.appearance.theme} · Density: {settings.appearance.density}</p>
                  <div className={cn('mt-4 grid gap-3 sm:grid-cols-3', settings.appearance.density === 'Compact' && 'gap-2')}>
                    {['Bookings', 'Revenue', 'Clients'].map((item) => (
                      <div key={item} className={cn('rounded-control border border-charcoal/10 bg-white', settings.appearance.density === 'Compact' ? 'p-3' : 'p-4')}>
                        <p className="text-[11px] uppercase tracking-[0.12em] text-charcoal/40">{item}</p>
                        <p className="mt-2 font-display text-xl text-charcoal">—</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {tab === 'account' && (
            <Card>
              <CardHeader title="Account settings" description="Manage your personal admin credentials." />
              <CardContent className="grid gap-5 sm:grid-cols-2">
                <Input label="Full name" value={account.name} onChange={(event) => setAccount((c) => ({ ...c, name: event.target.value }))} />
                <Input label="Email address" type="email" value={account.email} onChange={(event) => setAccount((c) => ({ ...c, email: event.target.value }))} />
                <Input label="New password" type="password" value={account.password} onChange={(event) => setAccount((c) => ({ ...c, password: event.target.value }))} placeholder="Leave blank to keep current" />
                <Input label="Confirm password" type="password" value={account.confirmPassword} onChange={(event) => setAccount((c) => ({ ...c, confirmPassword: event.target.value }))} placeholder="Repeat new password" />
                {accountError && <p className="text-sm text-red-600 sm:col-span-2">{accountError}</p>}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </form>
  )
}
