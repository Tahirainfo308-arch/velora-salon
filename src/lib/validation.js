import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export const registerSchema = loginSchema
  .extend({
    fullName: z.string().min(2, 'Enter your full name'),
    confirmPassword: z.string().min(8, 'Confirm your password'),
    terms: z.boolean().refine((value) => value === true, 'You must accept the terms'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
})

export const newsletterSchema = z.object({
  email: z.string().min(1, 'Enter your email address').email('Enter a valid email address'),
})

export const contactSchema = z.object({
  name: z.string().min(2, 'Enter your name'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  subject: z.string().min(3, 'Tell us what this is about'),
  message: z.string().min(12, 'Please add a little more detail'),
})

export const onboardingSchema = z.object({
  salonName: z.string().min(2, 'Enter your salon name'),
  ownerName: z.string().min(2, 'Enter the owner name'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  city: z.string().min(2, 'Enter your city'),
})

export const customerDetailsSchema = z.object({
  name: z.string().min(2, 'Enter your full name'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  phone: z
    .string()
    .min(7, 'Enter a valid phone number')
    .regex(/^[+()\-\s\d]+$/, 'Use numbers only, with optional + and spaces'),
  requests: z.string().max(500, 'Please keep your note under 500 characters').optional(),
})
