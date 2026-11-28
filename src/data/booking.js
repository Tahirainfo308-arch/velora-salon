export const bookingSteps = [
  { label: 'Salon', path: '/book' },
  { label: 'Service', path: 'services' },
  { label: 'Staff', path: 'staff' },
  { label: 'Date & time', path: 'date-time' },
  { label: 'Confirm', path: 'confirm' },
]

export const salons = [
  {
    id: 'velora-maison',
    name: 'VELORA Maison',
    area: 'Beverly Hills, Los Angeles',
    rating: '4.9',
    reviews: '312 reviews',
    note: 'Signature hair, skin and bridal atelier.',
    initials: 'VM',
  },
  {
    id: 'velora-atelier',
    name: 'VELORA Atelier',
    area: 'SoHo, New York',
    rating: '4.8',
    reviews: '248 reviews',
    note: 'Editorial styling and precision colour.',
    initials: 'VA',
  },
  {
    id: 'velora-haven',
    name: 'VELORA Haven',
    area: 'Mayfair, London',
    rating: '4.9',
    reviews: '196 reviews',
    note: 'Quiet luxury treatments and nail studio.',
    initials: 'VH',
  },
]

export const services = [
  {
    id: 'signature-cut',
    name: 'Signature Cut & Style',
    category: 'Hair',
    duration: '60 min',
    price: '$95',
    description: 'Consultation, tailored cut and polished finish.',
  },
  {
    id: 'radiance-facial',
    name: 'Radiance Facial',
    category: 'Skin',
    duration: '75 min',
    price: '$140',
    description: 'Deep cleansing, renewal mask and lifting massage.',
  },
  {
    id: 'gel-manicure',
    name: 'Gel Manicure',
    category: 'Nails',
    duration: '45 min',
    price: '$65',
    description: 'Shaping, cuticle care and long-wear colour.',
  },
  {
    id: 'bridal-ritual',
    name: 'Bridal Ritual',
    category: 'Bridal',
    duration: '120 min',
    price: '$260',
    description: 'A complete styling ritual for your occasion.',
  },
]

export const stylists = [
  {
    id: 'maya-chen',
    name: 'Maya Chen',
    role: 'Creative Director',
    specialties: ['Cutting', 'Colour'],
    rating: '4.9',
  },
  {
    id: 'elena-ross',
    name: 'Elena Ross',
    role: 'Senior Skin Therapist',
    specialties: ['Facials', 'Skin'],
    rating: '4.8',
  },
  {
    id: 'priya-shah',
    name: 'Priya Shah',
    role: 'Nail Artist',
    specialties: ['Manicure', 'Nail art'],
    rating: '4.9',
  },
]

export const timeSlots = ['09:00 AM', '09:30 AM', '11:00 AM', '01:15 PM', '02:30 PM', '04:00 PM']
