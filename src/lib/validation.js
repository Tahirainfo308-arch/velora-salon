const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^[+()\-\s\d]+$/

function required(message) {
  return (value) => {
    if (typeof value === 'boolean') return value ? null : message
    if (value === undefined || value === null || String(value).trim() === '') return message
    return null
  }
}

function min(length, message) {
  return (value) => {
    if (value === undefined || value === null || value === '') return message
    return String(value).trim().length >= length ? null : message
  }
}

function max(length, message) {
  return (value) => {
    if (value === undefined || value === null || value === '') return null
    return String(value).length <= length ? null : message
  }
}

function email(message = 'Enter a valid email address', emptyMessage = 'Email is required') {
  return (value) => {
    const missing = required(emptyMessage)(value)
    if (missing) return missing
    return emailPattern.test(String(value).trim()) ? null : message
  }
}

function pattern(regex, message) {
  return (value) => {
    if (value === undefined || value === null || value === '') return null
    return regex.test(String(value).trim()) ? null : message
  }
}

function createSchema(fields, refinements = []) {
  return {
    fields,
    safeParse(values) {
      const errors = {}
      const data = { ...values }

      Object.entries(fields).forEach(([name, validate]) => {
        const message = validate(values[name], values)
        if (message) errors[name] = { message }
      })

      refinements.forEach(({ validate }) => {
        const result = validate(values)
        if (!result) return
        const [name, message] = result
        if (!errors[name]) errors[name] = { message }
      })

      return Object.keys(errors).length ? { success: false, errors } : { success: true, data }
    },
  }
}

const emailField = email()

export const loginSchema = createSchema({
  email: emailField,
  password: min(8, 'Password must be at least 8 characters'),
})

export const registerSchema = createSchema(
  {
    fullName: min(2, 'Enter your full name'),
    email: emailField,
    password: min(8, 'Password must be at least 8 characters'),
    confirmPassword: min(8, 'Confirm your password'),
    terms: required('You must accept the terms'),
  },
  [
    {
      validate: (values) =>
        values.password === values.confirmPassword
          ? null
          : ['confirmPassword', 'Passwords do not match'],
    },
  ],
)

export const forgotPasswordSchema = createSchema({ email: emailField })

export const newsletterSchema = createSchema({
  email: email('Enter a valid email address', 'Enter your email address'),
})

export const contactSchema = createSchema({
  name: min(2, 'Enter your name'),
  email: emailField,
  subject: min(3, 'Tell us what this is about'),
  message: min(12, 'Please add a little more detail'),
})

export const onboardingSchema = createSchema({
  salonName: min(2, 'Enter your salon name'),
  ownerName: min(2, 'Enter the owner name'),
  email: emailField,
  city: min(2, 'Enter your city'),
})

export const customerDetailsSchema = createSchema({
  name: min(2, 'Enter your full name'),
  email: emailField,
  phone: (value, values) => {
    const missing = required('Enter a valid phone number')(value)
    if (missing) return missing
    if (String(value).trim().length < 7) return 'Enter a valid phone number'
    return pattern(phonePattern, 'Use numbers only, with optional + and spaces')(value, values)
  },
  requests: max(500, 'Please keep your note under 500 characters'),
})
