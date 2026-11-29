import { Link, NavLink } from '@/lib/router'
import { ArrowUpRight, ChevronRight, X } from '@/components/common/Icon'
import { Avatar, Logo } from '@/components/common'
import { adminNavGroups } from '@/data/navigation'
import { cn } from '@/utils/cn'

function itemClass({ isActive }) {
  return cn(
    'group flex items-center gap-3 rounded-control px-3 py-2.5 text-sm transition-all',
    isActive
      ? 'bg-burgundy text-ivory shadow-soft'
      : 'text-charcoal/60 hover:bg-ivory hover:text-charcoal',
  )
}

export default function AdminSidebar({ onClose }) {
  return (
    <aside className="flex h-full w-full flex-col border-r border-charcoal/10 bg-white px-4 py-6">
      <div className="flex items-center justify-between px-2">
        <Logo />
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-control text-charcoal/50 hover:bg-ivory hover:text-charcoal"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <nav className="mt-10 flex-1 space-y-8 overflow-y-auto pr-1" aria-label="Admin navigation">
        {adminNavGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/35">
              {group.label}
            </p>
            <div className="mt-3 space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onClose}
                  className={itemClass}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="flex-1">{item.label}</span>
                  <ChevronRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-60" />
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-6 rounded-card border border-charcoal/10 bg-ivory/70 p-4">
        <div className="flex items-center gap-3">
          <Avatar name="Avery Stone" size="sm" status="online" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-charcoal">Avery Stone</p>
            <p className="truncate text-xs text-charcoal/45">VELORA Maison</p>
          </div>
        </div>
        <Link
          to="/"
          className="mt-4 flex items-center justify-between text-xs font-medium text-burgundy hover:text-burgundy-dark"
        >
          View public site <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </aside>
  )
}
