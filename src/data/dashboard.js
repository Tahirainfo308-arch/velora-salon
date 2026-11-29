import { CalendarDays, CreditCard, Star, Users } from '@/components/common/Icon'

export const dashboardStats = [
  {
    label: 'Monthly revenue',
    value: '$18,420',
    change: '+12.4%',
    note: 'vs. last month',
    icon: CreditCard,
  },
  {
    label: 'Appointments',
    value: '248',
    change: '+8.2%',
    note: 'this month',
    icon: CalendarDays,
  },
  {
    label: 'Active clients',
    value: '1,284',
    change: '+5.7%',
    note: 'returning 68%',
    icon: Users,
  },
  {
    label: 'Client rating',
    value: '4.9',
    change: '+0.2',
    note: 'from 312 reviews',
    icon: Star,
  },
]

export const revenueData = [
  { month: 'Apr', revenue: 12400, target: 11000 },
  { month: 'May', revenue: 13900, target: 12000 },
  { month: 'Jun', revenue: 13200, target: 12500 },
  { month: 'Jul', revenue: 15800, target: 13000 },
  { month: 'Aug', revenue: 17100, target: 14500 },
  { month: 'Sep', revenue: 16400, target: 15000 },
  { month: 'Oct', revenue: 18420, target: 16000 },
]

export const serviceMix = [
  { name: 'Hair', value: 42, color: '#542536' },
  { name: 'Skin', value: 28, color: '#C6A477' },
  { name: 'Nails', value: 18, color: '#E8D5D2' },
  { name: 'Wellness', value: 12, color: '#272323' },
]

export const recentAppointments = [
  {
    id: 'APT-1042',
    client: 'Amelia Hart',
    service: 'Signature Cut & Style',
    staff: 'Maya Chen',
    time: '09:30 AM',
    status: 'Confirmed',
  },
  {
    id: 'APT-1043',
    client: 'Sofia Bennett',
    service: 'Radiance Facial',
    staff: 'Elena Ross',
    time: '11:00 AM',
    status: 'Checked in',
  },
  {
    id: 'APT-1044',
    client: 'Noah Williams',
    service: 'Classic Shave',
    staff: 'Adrian Cole',
    time: '01:15 PM',
    status: 'Pending',
  },
  {
    id: 'APT-1045',
    client: 'Isla Morgan',
    service: 'Gel Manicure',
    staff: 'Priya Shah',
    time: '03:45 PM',
    status: 'Confirmed',
  },
]

export const staffPerformance = [
  { name: 'Maya', bookings: 64, revenue: 4820 },
  { name: 'Elena', bookings: 52, revenue: 4160 },
  { name: 'Priya', bookings: 47, revenue: 3540 },
  { name: 'Adrian', bookings: 39, revenue: 2980 },
]
