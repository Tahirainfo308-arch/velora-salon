import {
  BarChart3,
  Calendar,
  CalendarDays,
  CreditCard,
  LayoutDashboard,
  Receipt,
  Scissors,
  Settings,
  Sparkles,
  UserRound,
  Users,
} from '@/components/common/Icon'

export const publicNavLinks = [
  { label: 'Home', to: '/#home' },
  { label: 'Features', to: '/#features' },
  { label: 'Services', to: '/#services' },
  { label: 'Pricing', to: '/#pricing' },
  { label: 'About', to: '/about' },
]

export const adminNavGroups = [
  {
    label: 'Workspace',
    items: [
      { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
      { label: 'Appointments', to: '/admin/appointments', icon: CalendarDays },
      { label: 'Calendar', to: '/admin/calendar', icon: Calendar },
      { label: 'Clients', to: '/admin/clients', icon: Users },
    ],
  },
  {
    label: 'Business',
    items: [
      { label: 'Staff', to: '/admin/staff', icon: UserRound },
      { label: 'Services', to: '/admin/services', icon: Scissors },
      { label: 'Payments', to: '/admin/payments', icon: CreditCard },
      { label: 'Expenses', to: '/admin/expenses', icon: Receipt },
      { label: 'Reports', to: '/admin/reports', icon: BarChart3 },
    ],
  },
  {
    label: 'Preferences',
    items: [{ label: 'Settings', to: '/admin/settings', icon: Settings }],
  },
]

export const footerLinkGroups = [
  {
    label: 'Platform',
    links: [
      { label: 'Features', to: '/#features' },
      { label: 'Services', to: '/#services' },
      { label: 'Pricing', to: '/#pricing' },
      { label: 'FAQ', to: '/#faq' },
      { label: 'Your workspace', to: '/admin' },
    ],
  },
  {
    label: 'Company',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Salon onboarding', to: '/onboarding' },
    ],
  },
  {
    label: 'Account',
    links: [
      { label: 'Sign in', to: '/login' },
      { label: 'Create account', to: '/register' },
      { label: 'Reset password', to: '/forgot-password' },
    ],
  },
]
