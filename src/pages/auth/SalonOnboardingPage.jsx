import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Plus, Sparkles, Trash2 } from 'lucide-react'
import { Badge, Button, Card, Input } from '@/components/common'

const STORAGE_KEY = 'velora-onboarding'

const steps = [
  { label: 'Salon information', short: 'Salon' },
  { label: 'Location & contact', short: 'Location' },
  { label: 'Salon categories', short: 'Types' },
  { label: 'Services', short: 'Services' },
  { label: 'Staff members', short: 'Staff' },
  { label: 'Review & finish', short: 'Review' },
]

const categoryOptions = ['Hair', 'Nails', 'Skincare', 'Spa & Wellness', 'Bridal', "Men's Grooming"]

const emptyData = {
  salonName: '',
  ownerName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  website: '',
  categories: [],
  services: [{ id: 'service-initial', name: '', duration: '', price: '' }],
  staff: [{ id: 'staff-initial', name: '', role: '', email: '' }],
}

const createId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return { data: emptyData, step: 0 }
    const parsed = JSON.parse(saved)
    const merged = { ...emptyData, ...parsed.data }
    return {
      data: {
        ...merged,
        categories: Array.isArray(merged.categories) ? merged.categories : [],
        services: merged.services?.length ? merged.services : emptyData.services,
        staff: merged.staff?.length ? merged.staff : emptyData.staff,
      },
      step: typeof parsed.step === 'number' ? parsed.step : 0,
    }
  } catch {
    return { data: emptyData, step: 0 }
  }
}

function validateStep(currentStep, values) {
  const nextErrors = {}
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (currentStep === 0) {
    if (!values.salonName.trim()) nextErrors.salonName = 'Enter your salon name'
    if (!values.ownerName.trim()) nextErrors.ownerName = 'Enter the owner name'
    if (!values.email.trim()) nextErrors.email = 'Email is required'
    else if (!emailPattern.test(values.email)) nextErrors.email = 'Enter a valid email address'
    if (!values.phone.trim()) nextErrors.phone = 'Enter a contact number'
  }

  if (currentStep === 1) {
    if (!values.address.trim()) nextErrors.address = 'Enter the street address'
    if (!values.city.trim()) nextErrors.city = 'Enter the city'
    if (!values.state.trim()) nextErrors.state = 'Enter the state or region'
    if (!values.postalCode.trim()) nextErrors.postalCode = 'Enter the postal code'
  }

  if (currentStep === 2 && values.categories.length === 0) {
    nextErrors.categories = 'Choose at least one category'
  }

  if (currentStep === 3) {
    values.services.forEach((service, index) => {
      if (!service.name.trim()) nextErrors[`services.${index}.name`] = 'Enter a service name'
      if (!service.duration.trim()) nextErrors[`services.${index}.duration`] = 'Add a duration'
      if (!service.price.trim()) nextErrors[`services.${index}.price`] = 'Add a price'
    })
  }

  if (currentStep === 4) {
    values.staff.forEach((member, index) => {
      if (!member.name.trim()) nextErrors[`staff.${index}.name`] = 'Enter a staff name'
      if (!member.role.trim()) nextErrors[`staff.${index}.role`] = 'Enter a role'
      if (!member.email.trim()) nextErrors[`staff.${index}.email`] = 'Enter an email address'
      else if (!emailPattern.test(member.email))
        nextErrors[`staff.${index}.email`] = 'Enter a valid email address'
    })
  }

  return nextErrors
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-charcoal/5 py-3 last:border-b-0">
      <span className="text-xs uppercase tracking-[0.12em] text-charcoal/40">{label}</span>
      <span className="text-right text-sm text-charcoal/75">{value || 'Not provided'}</span>
    </div>
  )
}

export default function SalonOnboardingPage() {
  const [initial] = useState(loadState)
  const [data, setData] = useState(initial.data)
  const [step, setStep] = useState(initial.step)
  const [errors, setErrors] = useState({})
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (finished) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, step }))
  }, [data, step, finished])

  const clearError = (field) => {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const updateField = (field, value) => {
    clearError(field)
    setData((current) => ({ ...current, [field]: value }))
  }

  const toggleCategory = (category) => {
    clearError('categories')
    setData((current) => ({
      ...current,
      categories: current.categories.includes(category)
        ? current.categories.filter((item) => item !== category)
        : [...current.categories, category],
    }))
  }

  const updateListItem = (key, index, field, value) => {
    const errorKey = `${key}.${index}.${field}`
    clearError(errorKey)
    setData((current) => ({
      ...current,
      [key]: current[key].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }))
  }

  const addListItem = (key, template) => {
    setData((current) => ({
      ...current,
      [key]: [...current[key], { id: createId(key), ...template }],
    }))
  }

  const removeListItem = (key, id) => {
    setData((current) => ({
      ...current,
      [key]: current[key].filter((item) => item.id !== id),
    }))
  }

  const handleNext = () => {
    const validationErrors = validateStep(step, data)
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    setStep((current) => Math.min(current + 1, steps.length - 1))
  }

  const handleBack = () => {
    setErrors({})
    setStep((current) => Math.max(current - 1, 0))
  }

  const handleFinish = () => {
    localStorage.removeItem(STORAGE_KEY)
    setErrors({})
    setFinished(true)
  }

  const handleReset = () => {
    setData(emptyData)
    setStep(0)
    setErrors({})
    setFinished(false)
  }

  const renderStep = () => {
    if (step === 0) {
      return (
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Salon name"
            placeholder="VELORA Maison"
            value={data.salonName}
            onChange={(event) => updateField('salonName', event.target.value)}
            error={errors.salonName}
            containerClassName="sm:col-span-2"
          />
          <Input
            label="Owner name"
            placeholder="Avery Stone"
            value={data.ownerName}
            onChange={(event) => updateField('ownerName', event.target.value)}
            error={errors.ownerName}
          />
          <Input
            label="Work email"
            type="email"
            placeholder="avery@salon.com"
            value={data.email}
            onChange={(event) => updateField('email', event.target.value)}
            error={errors.email}
          />
          <Input
            label="Phone number"
            placeholder="+1 (310) 555 0188"
            value={data.phone}
            onChange={(event) => updateField('phone', event.target.value)}
            error={errors.phone}
            containerClassName="sm:col-span-2"
          />
        </div>
      )
    }

    if (step === 1) {
      return (
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Street address"
            placeholder="9401 Wilshire Boulevard"
            value={data.address}
            onChange={(event) => updateField('address', event.target.value)}
            error={errors.address}
            containerClassName="sm:col-span-2"
          />
          <Input
            label="City"
            placeholder="Beverly Hills"
            value={data.city}
            onChange={(event) => updateField('city', event.target.value)}
            error={errors.city}
          />
          <Input
            label="State or region"
            placeholder="California"
            value={data.state}
            onChange={(event) => updateField('state', event.target.value)}
            error={errors.state}
          />
          <Input
            label="Postal code"
            placeholder="90212"
            value={data.postalCode}
            onChange={(event) => updateField('postalCode', event.target.value)}
            error={errors.postalCode}
          />
          <Input
            label="Website"
            placeholder="veloramaison.com"
            value={data.website}
            onChange={(event) => updateField('website', event.target.value)}
            hint="Optional for this demo"
          />
        </div>
      )
    }

    if (step === 2) {
      return (
        <div>
          <div className="grid gap-3 sm:grid-cols-2">
            {categoryOptions.map((category) => {
              const selected = data.categories.includes(category)
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => toggleCategory(category)}
                  aria-pressed={selected}
                  className={`flex items-center justify-between gap-4 rounded-control border px-5 py-4 text-left text-sm transition-colors ${
                    selected
                      ? 'border-burgundy bg-burgundy/5 text-burgundy'
                      : 'border-charcoal/10 bg-white text-charcoal/60 hover:border-champagne'
                  }`}
                >
                  {category}
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                      selected ? 'border-burgundy bg-burgundy text-ivory' : 'border-charcoal/20'
                    }`}
                  >
                    {selected && <Check className="h-3 w-3" />}
                  </span>
                </button>
              )
            })}
          </div>
          {errors.categories && <p className="mt-3 text-xs text-red-600">{errors.categories}</p>}
        </div>
      )
    }

    if (step === 3) {
      return (
        <div className="space-y-4">
          {data.services.map((service, index) => (
            <Card key={service.id} className="p-5">
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-lg text-charcoal">Service {index + 1}</p>
                {data.services.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeListItem('services', service.id)}
                    aria-label={`Remove service ${index + 1}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal/40 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-[1.5fr_1fr_1fr]">
                <Input
                  label="Service name"
                  placeholder="Signature Cut & Style"
                  value={service.name}
                  onChange={(event) => updateListItem('services', index, 'name', event.target.value)}
                  error={errors[`services.${index}.name`]}
                />
                <Input
                  label="Duration"
                  placeholder="60 min"
                  value={service.duration}
                  onChange={(event) => updateListItem('services', index, 'duration', event.target.value)}
                  error={errors[`services.${index}.duration`]}
                />
                <Input
                  label="Price"
                  placeholder="$95"
                  value={service.price}
                  onChange={(event) => updateListItem('services', index, 'price', event.target.value)}
                  error={errors[`services.${index}.price`]}
                />
              </div>
            </Card>
          ))}
          <Button
            type="button"
            variant="outline"
            leftIcon={Plus}
            onClick={() => addListItem('services', { name: '', duration: '', price: '' })}
          >
            Add service
          </Button>
        </div>
      )
    }

    if (step === 4) {
      return (
        <div className="space-y-4">
          {data.staff.map((member, index) => (
            <Card key={member.id} className="p-5">
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-lg text-charcoal">Team member {index + 1}</p>
                {data.staff.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeListItem('staff', member.id)}
                    aria-label={`Remove team member ${index + 1}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal/40 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <Input
                  label="Full name"
                  placeholder="Maya Chen"
                  value={member.name}
                  onChange={(event) => updateListItem('staff', index, 'name', event.target.value)}
                  error={errors[`staff.${index}.name`]}
                />
                <Input
                  label="Role"
                  placeholder="Creative Director"
                  value={member.role}
                  onChange={(event) => updateListItem('staff', index, 'role', event.target.value)}
                  error={errors[`staff.${index}.role`]}
                />
                <Input
                  label="Work email"
                  type="email"
                  placeholder="maya@salon.com"
                  value={member.email}
                  onChange={(event) => updateListItem('staff', index, 'email', event.target.value)}
                  error={errors[`staff.${index}.email`]}
                />
              </div>
            </Card>
          ))}
          <Button
            type="button"
            variant="outline"
            leftIcon={Plus}
            onClick={() => addListItem('staff', { name: '', role: '', email: '' })}
          >
            Add team member
          </Button>
        </div>
      )
    }

    return (
      <div className="space-y-5">
        <Card className="p-6">
          <h3 className="font-display text-xl text-charcoal">Salon information</h3>
          <div className="mt-3">
            <SummaryRow label="Salon" value={data.salonName} />
            <SummaryRow label="Owner" value={data.ownerName} />
            <SummaryRow label="Email" value={data.email} />
            <SummaryRow label="Phone" value={data.phone} />
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-display text-xl text-charcoal">Location & contact</h3>
          <div className="mt-3">
            <SummaryRow label="Address" value={data.address} />
            <SummaryRow label="City" value={data.city} />
            <SummaryRow label="Region" value={data.state} />
            <SummaryRow label="Postal code" value={data.postalCode} />
            <SummaryRow label="Website" value={data.website} />
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-display text-xl text-charcoal">Categories</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {data.categories.length ? (
              data.categories.map((category) => <Badge key={category} tone="gold">{category}</Badge>)
            ) : (
              <p className="text-sm text-charcoal/45">Not provided</p>
            )}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-display text-xl text-charcoal">Services</h3>
          <div className="mt-3">
            {data.services.map((service) => (
              <SummaryRow
                key={service.id}
                label={service.name || 'Untitled service'}
                value={[service.duration, service.price].filter(Boolean).join(' · ')}
              />
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-display text-xl text-charcoal">Team members</h3>
          <div className="mt-3">
            {data.staff.map((member) => (
              <SummaryRow
                key={member.id}
                label={member.name || 'Untitled member'}
                value={[member.role, member.email].filter(Boolean).join(' · ')}
              />
            ))}
          </div>
        </Card>
      </div>
    )
  }

  if (finished) {
    return (
      <div>
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Check className="h-7 w-7" />
        </span>
        <p className="eyebrow mt-7">Setup complete</p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-charcoal">
          Your atelier is ready.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/55">
          We captured your salon details locally for this demo. Nothing was sent to a server, and the
          saved draft has been cleared.
        </p>
        <div className="mt-8 rounded-card border border-charcoal/10 bg-ivory/70 p-4 text-xs leading-relaxed text-charcoal/50">
          Frontend onboarding simulation — no account, API request or database write was performed.
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button as={Link} to="/admin" rightIcon={ArrowRight}>
            Open demo dashboard
          </Button>
          <Button variant="outline" onClick={handleReset}>
            Start another setup
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Salon onboarding</p>
          <h1 className="mt-4 font-display text-4xl leading-tight text-charcoal">
            Welcome to the atelier
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/55">
            Six gentle steps to shape your workspace. Your progress is saved in this browser.
          </p>
        </div>
        <Badge tone="neutral" dot>
          Draft saved locally
        </Badge>
      </div>

      <ol className="mt-8 grid grid-cols-6 gap-2">
        {steps.map((item, index) => {
          const complete = index < step
          const active = index === step
          return (
            <li key={item.label}>
              <button
                type="button"
                onClick={() => {
                  if (index <= step) {
                    setErrors({})
                    setStep(index)
                  }
                }}
                disabled={index > step}
                className={`flex w-full flex-col items-center gap-2 rounded-control border px-1 py-3 text-center transition-colors ${
                  active
                    ? 'border-burgundy bg-burgundy text-ivory'
                    : complete
                      ? 'border-champagne bg-champagne/10 text-burgundy'
                      : 'border-charcoal/10 bg-white text-charcoal/35'
                } disabled:cursor-not-allowed`}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-[10px]">
                  {complete ? <Check className="h-3 w-3" /> : index + 1}
                </span>
                <span className="hidden text-[10px] font-medium leading-tight sm:block">{item.label}</span>
                <span className="text-[10px] font-medium leading-tight sm:hidden">{item.short}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-rose/60">
        <div
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          className="h-full rounded-full bg-burgundy transition-all duration-300"
        />
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne-dark">
            Step {step + 1} of {steps.length}
          </p>
          <h2 className="mt-1 font-display text-2xl text-charcoal">{steps[step].label}</h2>
        </div>
        <Sparkles className="h-4 w-4 text-champagne-dark" />
      </div>

      <form onSubmit={(event) => event.preventDefault()} className="mt-6">
        {renderStep()}
        <div className="mt-9 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="button"
            variant="outline"
            leftIcon={ArrowLeft}
            onClick={handleBack}
            disabled={step === 0}
          >
            Back
          </Button>
          {step < steps.length - 1 ? (
            <Button type="button" onClick={handleNext} rightIcon={ArrowRight}>
              Continue
            </Button>
          ) : (
            <Button type="button" onClick={handleFinish} rightIcon={Check}>
              Finish setup
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}
