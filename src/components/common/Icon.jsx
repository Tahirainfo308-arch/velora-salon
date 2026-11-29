import { createElement } from 'react'

const paths = {
  Apple: 'M12 7c-1-2-3-3-5-2-2 1-3 4-2 7 1 4 4 7 7 7 1 0 2-.5 3-1 1 .5 2 1 3 1 3 0 6-3 7-7 1-3 0-6-2-7-2-1-4 0-5 2-1-1-2-2-3-2s-2 1-3 2Z M12 7c0-2 1-4 3-5',
  ArrowLeft: 'M19 12H5 M11 18l-6-6 6-6',
  ArrowRight: 'M5 12h14 M13 6l6 6-6 6',
  ArrowUpRight: 'M7 17 17 7 M8 7h9v9',
  BadgeCheck: 'M12 3l2 2 3-.3.3 3 2 2-2 2-.3 3-3-.3-2 2-2-2-3 .3-.3-3-2-2 2-2 .3-3 3 .3 2-2Z M9 12l2 2 4-4',
  BarChart3: 'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
  Bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4',
  Building2: 'M4 21V5l8-3 8 3v16 M9 21v-5h6v5 M8 8h.01 M12 8h.01 M16 8h.01 M8 12h.01 M12 12h.01 M16 12h.01',
  Calendar: 'M7 3v3 M17 3v3 M4 9h16 M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z',
  CalendarCheck2: 'M7 3v3 M17 3v3 M4 9h16 M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z M9 15l2 2 4-4',
  CalendarClock: 'M7 3v3 M17 3v3 M4 9h16 M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z M12 13v4l3 2',
  CalendarDays: 'M7 3v3 M17 3v3 M4 9h16 M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z M8 13h.01 M12 13h.01 M16 13h.01 M8 17h.01 M12 17h.01',
  CalendarRange: 'M7 3v3 M17 3v3 M4 9h16 M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z M9 14h6',
  Check: 'm5 12 4 4L19 6',
  CheckCircle2: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M8 12l3 3 5-6',
  ChevronDown: 'm6 9 6 6 6-6',
  ChevronLeft: 'm15 18-6-6 6-6',
  ChevronRight: 'm9 18 6-6-6-6',
  Chrome: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 3a9 9 0 0 1 7.8 4.5H12a4.5 4.5 0 0 0-4.5 4.5 M4.2 7.5A9 9 0 0 0 12 21l3-5.2A4.5 4.5 0 0 1 7.5 12',
  CircleHelp: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7 M12 17h.01',
  ClipboardList: 'M9 4h6v3H9z M7 5H5v16h14V5h-2 M9 11h.01 M13 11h.01 M17 11h.01 M9 15h.01 M13 15h.01 M17 15h.01',
  Clock3: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2',
  Compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M15.5 8.5l-2 5-5 2 2-5 5-2Z',
  CreditCard: 'M3 7h18v12H3z M3 11h18 M7 16h4',
  Download: 'M12 3v12 M7 10l5 5 5-5 M4 21h16',
  Eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  EyeOff: 'M4 4l16 16 M10 5.2A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.7 M6.5 6.5C3.6 8.4 2 12 2 12s4 7 10 7c1.5 0 2.9-.4 4.1-1 M9.9 9.9a3 3 0 0 0 4.2 4.2',
  Facebook: 'M15 8h3V4h-3a4 4 0 0 0-4 4v3H8v4h3v5h4v-5h3l1-4h-4V8a1 1 0 0 1 1-1Z',
  FileText: 'M7 3h7l5 5v13H7z M14 3v5h5 M10 13h7 M10 17h7',
  Heart: 'M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1Z',
  HeartHandshake: 'M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21l4-3.8 M9 15l3 3 5-5 M16 10l3-3 2 2-3 3',
  Inbox: 'M4 4h16v16H4z M4 14h4l2 3h4l2-3h4',
  Instagram: 'M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M17 7h.01',
  LayoutDashboard: 'M4 4h7v7H4z M13 4h7v4h-7z M13 10h7v10h-7z M4 13h7v7H4z',
  Leaf: 'M20 4C11 4 5 8 5 15c0 2 1 4 3 5 7-1 12-7 12-16Z M5 20c3-5 7-8 12-11',
  Linkedin: 'M6 9v11 M6 5v.01 M11 20V9 M11 13a3 3 0 0 1 6 0v7 M11 9h6v2',
  Loader2: 'M12 3a9 9 0 1 0 9 9',
  LogOut: 'M10 4H5v16h5 M14 8l4 4-4 4 M8 12h10',
  Mail: 'M3 6h18v12H3z M3 7l9 6 9-6',
  MapPin: 'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  Menu: 'M4 7h16 M4 12h16 M4 17h16',
  MessageSquare: 'M4 5h16v11H9l-5 4V5Z',
  Minus: 'M5 12h14',
  MoreHorizontal: 'M5 12h.01 M12 12h.01 M19 12h.01',
  Palette: 'M12 21a9 9 0 1 0 0-18c5 0 9 3 9 7 0 3-2 4-4 4h-2a2 2 0 0 0-1 4Z M7.5 11h.01 M10 7.5h.01 M15 8h.01',
  Pencil: 'm4 20 4-1 11-11-3-3L5 16l-1 4Z M14 6l3 3',
  Phone: 'M6 3h4l2 5-2 2a12 12 0 0 0 4 4l2-2 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2Z',
  Plus: 'M12 5v14 M5 12h14',
  Printer: 'M7 8V3h10v5 M7 17H5V9h14v8h-2 M7 14h10v7H7z M17 12h.01',
  Receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3Z M9 8h6 M9 12h6 M9 16h3',
  Save: 'M5 3h12l4 4v14H5z M9 3v6h7V3 M8 21v-7h8v7',
  Scissors: 'M6 6l12 12 M18 6 6 18 M7 7a3 3 0 1 1-4-4 3 3 0 0 1 4 4Z M21 20a3 3 0 1 1-4-4 3 3 0 0 1 4 4Z',
  Search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z M21 21l-4-4',
  Send: 'M21 3 3 10l7 3 3 7 8-17Z M10 13l11-10',
  Settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M19.4 15a2 2 0 0 0 .4 2.2l.1.1-2.8 2.8-.1-.1a2 2 0 0 0-2.2-.4 2 2 0 0 0-1.2 1.8V22h-4v-.6a2 2 0 0 0-1.2-1.8 2 2 0 0 0-2.2.4l-.1.1L4.1 17.3l.1-.1a2 2 0 0 0 .4-2.2 2 2 0 0 0-1.8-1.2H2v-4h.6a2 2 0 0 0 1.8-1.2 2 2 0 0 0-.4-2.2l-.1-.1L6.9 4l.1.1a2 2 0 0 0 2.2.4A2 2 0 0 0 10.4 3V2h4v.6a2 2 0 0 0 1.2 1.8 2 2 0 0 0 2.2-.4l.1-.1 2.8 2.8-.1.1a2 2 0 0 0-.4 2.2 2 2 0 0 0 1.8 1.2H22v4h-.6a2 2 0 0 0-2 1.2Z',
  Shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z',
  ShieldCheck: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z M9 12l2 2 4-4',
  SlidersHorizontal: 'M4 7h10 M18 7h2 M4 17h2 M10 17h10 M14 4v6 M6 14v6',
  Sparkles: 'm12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z M19 15l.7 1.7L21 17l-1.3.7L19 19l-.7-1.3L17 17l1.3-.3L19 15Z M5 15l.7 1.7L7 17l-1.3.7L5 19l-.7-1.3L3 17l1.3-.3L5 15Z',
  Star: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z',
  Store: 'M4 9h16l-1 12H5L4 9Z M3 9l2-5h14l2 5 M9 21v-6h6v6',
  Trash2: 'M4 7h16 M9 7V4h6v3 M6 7l1 14h10l1-14 M10 11v6 M14 11v6',
  TrendingUp: 'M3 17l6-6 4 4 8-8 M15 7h6v6',
  UserRound: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M6 19a7 7 0 0 1 12 0',
  Users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M22 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8',
  Wallet: 'M3 7h18v13H3z M3 7l2-4h14l2 4 M16 13h4',
  X: 'M6 6l12 12 M18 6 6 18',
  Zap: 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z',
}

function createIcon(name) {
  return function Icon({ className, strokeWidth = 1.75, size, ...props }) {
    return createElement(
      'svg',
      {
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        width: size,
        height: size,
        className,
        'aria-hidden': 'true',
        ...props,
      },
      createElement('path', { d: paths[name] || paths.Sparkles }),
    )
  }
}

export const Apple = createIcon('Apple')
export const ArrowLeft = createIcon('ArrowLeft')
export const ArrowRight = createIcon('ArrowRight')
export const ArrowUpRight = createIcon('ArrowUpRight')
export const BadgeCheck = createIcon('BadgeCheck')
export const BarChart3 = createIcon('BarChart3')
export const Bell = createIcon('Bell')
export const Building2 = createIcon('Building2')
export const Calendar = createIcon('Calendar')
export const CalendarCheck2 = createIcon('CalendarCheck2')
export const CalendarClock = createIcon('CalendarClock')
export const CalendarDays = createIcon('CalendarDays')
export const CalendarRange = createIcon('CalendarRange')
export const Check = createIcon('Check')
export const CheckCircle2 = createIcon('CheckCircle2')
export const ChevronDown = createIcon('ChevronDown')
export const ChevronLeft = createIcon('ChevronLeft')
export const ChevronRight = createIcon('ChevronRight')
export const Chrome = createIcon('Chrome')
export const CircleHelp = createIcon('CircleHelp')
export const ClipboardList = createIcon('ClipboardList')
export const Clock3 = createIcon('Clock3')
export const Compass = createIcon('Compass')
export const CreditCard = createIcon('CreditCard')
export const Download = createIcon('Download')
export const Eye = createIcon('Eye')
export const EyeOff = createIcon('EyeOff')
export const Facebook = createIcon('Facebook')
export const FileText = createIcon('FileText')
export const Heart = createIcon('Heart')
export const HeartHandshake = createIcon('HeartHandshake')
export const Inbox = createIcon('Inbox')
export const Instagram = createIcon('Instagram')
export const LayoutDashboard = createIcon('LayoutDashboard')
export const Leaf = createIcon('Leaf')
export const Linkedin = createIcon('Linkedin')
export const Loader2 = createIcon('Loader2')
export const LogOut = createIcon('LogOut')
export const Mail = createIcon('Mail')
export const MapPin = createIcon('MapPin')
export const Menu = createIcon('Menu')
export const MessageSquare = createIcon('MessageSquare')
export const Minus = createIcon('Minus')
export const MoreHorizontal = createIcon('MoreHorizontal')
export const Palette = createIcon('Palette')
export const Pencil = createIcon('Pencil')
export const Phone = createIcon('Phone')
export const Plus = createIcon('Plus')
export const Printer = createIcon('Printer')
export const Receipt = createIcon('Receipt')
export const Save = createIcon('Save')
export const Scissors = createIcon('Scissors')
export const Search = createIcon('Search')
export const Send = createIcon('Send')
export const Settings = createIcon('Settings')
export const Shield = createIcon('Shield')
export const ShieldCheck = createIcon('ShieldCheck')
export const SlidersHorizontal = createIcon('SlidersHorizontal')
export const Sparkles = createIcon('Sparkles')
export const Star = createIcon('Star')
export const Store = createIcon('Store')
export const Trash2 = createIcon('Trash2')
export const TrendingUp = createIcon('TrendingUp')
export const UserRound = createIcon('UserRound')
export const Users = createIcon('Users')
export const Wallet = createIcon('Wallet')
export const X = createIcon('X')
export const Zap = createIcon('Zap')
