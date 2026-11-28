import { Badge, Avatar, Button, Dropdown } from '@/components/common'
import { Bell, LogOut, Menu, Search, Settings, UserRound } from 'lucide-react'

const accountItems = [
  { label: 'My profile', icon: UserRound },
  { label: 'Workspace settings', icon: Settings },
  { divider: true },
  { label: 'Sign out', icon: LogOut },
]

export default function AdminTopbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 border-b border-charcoal/10 bg-ivory/90 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center gap-4 px-4 sm:px-6 lg:px-8">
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

        <div className="hidden max-w-sm flex-1 items-center gap-3 rounded-control border border-charcoal/10 bg-white px-4 py-2.5 md:flex">
          <Search className="h-4 w-4 text-charcoal/35" />
          <input
            type="search"
            aria-label="Search dashboard"
            placeholder="Search clients, appointments…"
            className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal/35 focus:outline-none"
          />
          <kbd className="hidden rounded border border-charcoal/10 bg-ivory px-1.5 py-0.5 text-[10px] text-charcoal/40 sm:block">
            ⌘K
          </kbd>
        </div>

        <div className="flex flex-1 items-center justify-end gap-3 md:flex-none">
          <Badge tone="gold" dot className="hidden sm:inline-flex">
            Open
          </Badge>
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-control border border-charcoal/10 bg-white text-charcoal/55 transition-colors hover:border-champagne/50 hover:text-charcoal"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-burgundy ring-2 ring-white" />
          </button>
          <Dropdown
            items={accountItems}
            trigger={
              <span className="flex items-center gap-2 pr-1">
                <Avatar name="Avery Stone" size="xs" />
                <span className="hidden text-left sm:block">
                  <span className="block text-xs font-medium leading-tight text-charcoal">Avery Stone</span>
                  <span className="block text-[10px] leading-tight text-charcoal/45">Owner</span>
                </span>
              </span>
            }
          />
        </div>
      </div>
    </header>
  )
}
