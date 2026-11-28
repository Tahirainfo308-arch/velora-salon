import {
  BarChart3,
  CalendarDays,
  CreditCard,
  Settings,
  TrendingUp,
  UserRound,
  Users,
  Zap,
} from 'lucide-react'

export const trustStats = [
  { value: '1,200+', label: 'Salons', detail: 'using the platform' },
  { value: '84,000+', label: 'Appointments', detail: 'managed each month' },
  { value: '360k+', label: 'Clients', detail: 'profiles and histories' },
  { value: '31%', label: 'Revenue growth', detail: 'average demo uplift' },
]

export const platformHighlights = [
  'One calm workspace for the entire salon',
  'Live appointment book and team calendar',
  'Client histories, notes and preferences',
  'Revenue, payments and expenses together',
]

export const features = [
  {
    icon: CalendarDays,
    title: 'Smart Appointment Booking',
    description:
      'A refined booking flow with real-time availability, buffers, waitlists and thoughtful reminders.',
    meta: 'Booking',
  },
  {
    icon: Users,
    title: 'Client Relationship Management',
    description:
      'Every visit, preference and note in one elegant profile — so every client feels remembered.',
    meta: 'Clients',
  },
  {
    icon: UserRound,
    title: 'Staff Management',
    description:
      'Schedules, specialties, targets and performance views designed for modern salon teams.',
    meta: 'People',
  },
  {
    icon: BarChart3,
    title: 'Revenue Analytics',
    description:
      'Understand the rhythm of your business with calm, clear reporting across every service.',
    meta: 'Insight',
  },
  {
    icon: CreditCard,
    title: 'Payment Tracking',
    description:
      'Follow transactions, deposits, refunds and daily settlements without leaving your workspace.',
    meta: 'Finance',
  },
  {
    icon: Zap,
    title: 'Business Automation',
    description:
      'Replace repetitive admin with graceful automations for confirmations, follow-ups and reviews.',
    meta: 'Flow',
  },
]

export const serviceCategories = [
  {
    title: 'Hair Styling',
    image: '/images/service-hair-styling.jpg',
    meta: 'Cut · Colour · Styling',
    description: 'Editorial finishing for every chair, from signature cuts to transformative colour.',
  },
  {
    title: 'Nail Art',
    image: '/images/service-nail-art.jpg',
    meta: 'Manicure · Design · Care',
    description: 'A polished canvas for detail, texture and colour that keeps clients returning.',
  },
  {
    title: 'Skincare',
    image: '/images/service-skincare.jpg',
    meta: 'Facials · Rituals · Glow',
    description: 'Personalised treatments that turn everyday appointments into lasting rituals.',
  },
  {
    title: 'Spa & Wellness',
    image: '/images/service-spa-wellness.jpg',
    meta: 'Massage · Recovery · Calm',
    description: 'A quieter, restorative experience that completes the modern beauty offering.',
  },
]

export const howItWorks = [
  {
    number: '01',
    icon: Settings,
    title: 'Set up your salon',
    description: 'Add your space, services, team and booking rules in a guided, beautifully simple flow.',
    image: '/images/salon-interior.jpg',
  },
  {
    number: '02',
    icon: Users,
    title: 'Manage your team',
    description: 'Coordinate schedules, assign specialists and keep every appointment perfectly placed.',
    image: '/images/hero-beauty-portrait.jpg',
  },
  {
    number: '03',
    icon: TrendingUp,
    title: 'Grow your business',
    description: 'Watch revenue, retention and client love rise with insight that is easy to act on.',
    image: '/images/salon-studio.jpg',
  },
]

export const testimonials = [
  {
    name: 'Amelia Hart',
    role: 'Owner, Maison Rose',
    quote:
      'VELORA feels less like software and more like a well-run front desk. Our team moves faster, and the whole day feels calmer.',
    rating: 5,
    initials: 'AH',
  },
  {
    name: 'Sofia Bennett',
    role: 'Creative Director, Atelier Nine',
    quote:
      'The booking journey is genuinely beautiful. Clients notice the care in every step, from choosing a service to confirmation.',
    rating: 5,
    initials: 'SB',
  },
  {
    name: 'Noah Williams',
    role: 'General Manager, Haven Studio',
    quote:
      'For the first time, appointments, staff and revenue feel connected. We spend less time admin-ing and more time creating.',
    rating: 5,
    initials: 'NW',
  },
]

export const plans = [
  {
    name: 'Starter',
    price: '$0',
    cadence: 'forever',
    description: 'A considered starting point for independent stylists and intimate studios.',
    features: ['Up to 2 team members', 'Unlimited appointments', 'Client profiles', 'Basic insights'],
    cta: 'Start free',
    featured: false,
  },
  {
    name: 'Professional',
    price: '$79',
    cadence: 'per month',
    description: 'For growing salons that need more structure without losing their character.',
    features: [
      'Up to 15 team members',
      'Online booking page',
      'Payments and expenses',
      'Advanced analytics',
      'Automated reminders',
    ],
    cta: 'Choose professional',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: 'tailored',
    description: 'For multi-location beauty groups with a distinct standard of care.',
    features: [
      'Unlimited locations',
      'Custom permissions',
      'Dedicated onboarding',
      'Priority support',
      'Brand-led booking pages',
    ],
    cta: 'Talk to us',
    featured: false,
  },
]

export const landingFaqs = [
  {
    question: 'Is VELORA a real platform I can use today?',
    answer:
      'This is a premium frontend concept for the VELORA platform. All screens and interactions are functional in the browser, while backend services are planned for a later phase.',
  },
  {
    question: 'Can I explore the admin experience?',
    answer:
      'Yes. The dashboard overview, calendar, clients, staff, services, payments, expenses and reports are mapped into the frontend structure.',
  },
  {
    question: 'Are the images and testimonials real customer stories?',
    answer:
      'No. The photography is editorial stock imagery and the testimonials are clearly labelled demo content created for this design preview.',
  },
  {
    question: 'Does the booking journey work on mobile?',
    answer:
      'Yes. The booking flow uses a dedicated responsive layout with a progress stepper that adapts across screen sizes.',
  },
  {
    question: 'How is the design system organized?',
    answer:
      'Brand colours, typography, radii, shadows and reusable components are centralized so the product can scale consistently.',
  },
  {
    question: 'Can the platform support multiple salon locations?',
    answer:
      'The Enterprise plan and information architecture are structured for multi-location teams, roles and reporting.',
  },
]
