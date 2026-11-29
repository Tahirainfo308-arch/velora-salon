export const bookingSteps = [
  { label: 'Salon', path: '/' },
  { label: 'Service', path: 'services' },
  { label: 'Staff', path: 'staff' },
  { label: 'Date & time', path: 'date-time' },
  { label: 'Details', path: 'details' },
  { label: 'Confirm', path: 'confirm' },
]

export const emptyBookingDraft = {
  salonId: '',
  serviceId: '',
  stylistId: '',
  date: '',
  time: '',
  customer: {
    name: '',
    email: '',
    phone: '',
    requests: '',
  },
  reference: '',
  completed: false,
}

export const salons = [
  {
    id: 'velora-maison',
    name: 'VELORA Maison',
    area: 'Beverly Hills, Los Angeles',
    rating: '4.9',
    reviews: '312 reviews',
    note: 'Signature hair, skin and bridal atelier.',
    initials: 'VM',
    image: '/images/salon-interior.jpg',
    categories: ['Hair', 'Skin', 'Bridal'],
  },
  {
    id: 'velora-atelier',
    name: 'VELORA Atelier',
    area: 'SoHo, New York',
    rating: '4.8',
    reviews: '248 reviews',
    note: 'Editorial styling and precision colour.',
    initials: 'VA',
    image: '/images/salon-studio.jpg',
    categories: ['Hair', 'Colour', 'Bridal'],
  },
  {
    id: 'velora-haven',
    name: 'VELORA Haven',
    area: 'Mayfair, London',
    rating: '4.9',
    reviews: '196 reviews',
    note: 'Quiet luxury treatments and nail studio.',
    initials: 'VH',
    image: '/images/service-spa-wellness.jpg',
    categories: ['Nails', 'Skin', 'Spa'],
  },
]

export const services = [
  {
    id: 'signature-cut',
    name: 'Signature Cut & Style',
    category: 'Hair',
    duration: '60 min',
    price: '$95',
    priceValue: 95,
    image: '/images/service-hair-styling.jpg',
    description: 'Consultation, tailored cut and polished finish.',
  },
  {
    id: 'radiance-facial',
    name: 'Radiance Facial',
    category: 'Skin',
    duration: '75 min',
    price: '$140',
    priceValue: 140,
    image: '/images/service-skincare.jpg',
    description: 'Deep cleansing, renewal mask and lifting massage.',
  },
  {
    id: 'gel-manicure',
    name: 'Gel Manicure',
    category: 'Nails',
    duration: '45 min',
    price: '$65',
    priceValue: 65,
    image: '/images/service-nail-art.jpg',
    description: 'Shaping, cuticle care and long-wear colour.',
  },
  {
    id: 'bridal-ritual',
    name: 'Bridal Ritual',
    category: 'Bridal',
    duration: '120 min',
    price: '$260',
    priceValue: 260,
    image: '/images/hero-beauty-portrait.jpg',
    description: 'A complete styling ritual for your occasion.',
  },
  {
    id: 'calm-spa-ritual',
    name: 'Calm Spa Ritual',
    category: 'Spa',
    duration: '90 min',
    price: '$180',
    priceValue: 180,
    image: '/images/service-spa-wellness.jpg',
    description: 'A slow ritual of warm oils, pressure work and stillness.',
  },
]

export const stylists = [
  {
    id: 'maya-chen',
    name: 'Maya Chen',
    role: 'Creative Director',
    specialties: ['Cutting', 'Colour'],
    rating: '4.9',
    available: true,
    portrait: '/images/hero-beauty-portrait.jpg',
  },
  {
    id: 'elena-ross',
    name: 'Elena Ross',
    role: 'Senior Skin Therapist',
    specialties: ['Facials', 'Skin'],
    rating: '4.8',
    available: true,
    portrait: '/images/service-skincare.jpg',
  },
  {
    id: 'priya-shah',
    name: 'Priya Shah',
    role: 'Nail Artist',
    specialties: ['Manicure', 'Nail art'],
    rating: '4.9',
    available: true,
    portrait: '/images/service-nail-art.jpg',
  },
  {
    id: 'noah-reed',
    name: 'Noah Reed',
    role: 'Colour Specialist',
    specialties: ['Colour', 'Bridal'],
    rating: '4.7',
    available: false,
    portrait: '/images/salon-studio.jpg',
  },
]

export const timeSlots = ['09:00 AM', '09:30 AM', '11:00 AM', '01:15 PM', '02:30 PM', '04:00 PM']

export const staffAvailability = {
  'maya-chen': ['09:00 AM', '11:00 AM', '01:15 PM', '04:00 PM'],
  'elena-ross': ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM'],
  'priya-shah': ['09:00 AM', '09:30 AM', '01:15 PM', '02:30 PM'],
  'noah-reed': ['11:00 AM', '02:30 PM'],
}

export function createBookingReference() {
  const stamp = new Date().getFullYear().toString().slice(-2)
  const sequence = Math.floor(1000 + Math.random() * 9000)
  return `VL-${stamp}-${sequence}`
}
