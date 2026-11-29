import { useEffect, useMemo, useState } from 'react'
import { Clock3, Pencil, Plus, Search, SlidersHorizontal, Trash2, Users } from 'lucide-react'
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  LoadingState,
  Modal,
  Select,
  Table,
} from '@/components/common'
import { AdminPageHeader, FilterSelect, StatusBadge } from '@/components/admin/AdminUi'
import { adminServices, adminStaff } from '@/data/admin'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/formatters'

const STORAGE_KEY = 'velora-admin-services'
const FORM_ID = 'admin-service-form'
const CATEGORY_OPTIONS = ['Hair', 'Skincare', 'Nails', 'Spa']
const STATUS_OPTIONS = ['Active', 'Inactive']
const emptyForm = {
  name: '',
  category: '',
  image: '/images/service-hair-styling.jpg',
  duration: '',
  price: '',
  assignedStaff: [],
  description: '',
  status: 'Active',
}

function nextId(items) {
  const max = items.reduce((current, item) => {
    const match = /^SV-(\d+)$/.exec(item.id || '')
    return match ? Math.max(current, Number(match[1])) : current
  }, 400)
  return `SV-${max + 1}`
}

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Service name is required.'
  if (!form.category) errors.category = 'Select a category.'
  if (!form.duration.trim()) errors.duration = 'Duration is required.'
  if (!String(form.price).trim()) errors.price = 'Price is required.'
  else if (Number.isNaN(Number(form.price)) || Number(form.price) <= 0) errors.price = 'Enter a valid price.'
  if (!form.description.trim()) errors.description = 'Description is required.'
  if (!form.assignedStaff.length) errors.assignedStaff = 'Assign at least one staff member.'
  if (!form.status) errors.status = 'Select a status.'
  return errors
}

function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded bg-charcoal/10', className)} />
}

export default function AdminServicesPage() {
  const [services, setServices] = useLocalStorage(STORAGE_KEY, adminServices)
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [deleteId, setDeleteId] = useState(null)

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 450)
    return () => window.clearTimeout(timeout)
  }, [])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return services.filter((service) => {
      const matchesQuery =
        !needle ||
        service.name.toLowerCase().includes(needle) ||
        service.category.toLowerCase().includes(needle)
      return matchesQuery && (category === 'all' || service.category === category)
    })
  }, [services, query, category])

  const categories = ['all', ...CATEGORY_OPTIONS]
  const deleting = services.find((service) => service.id === deleteId)

  const stats = [
    { label: 'Total services', value: services.length },
    { label: 'Active', value: services.filter((service) => service.status === 'Active').length },
    { label: 'Categories', value: new Set(services.map((service) => service.category)).size },
    {
      label: 'Avg. price',
      value: formatCurrency(
        services.length ? services.reduce((sum, service) => sum + Number(service.price || 0), 0) / services.length : 0,
      ),
    },
  ]

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setErrors({})
    setFormOpen(true)
  }

  const openEdit = (service) => {
    setEditing(service)
    setForm({
      name: service.name,
      category: service.category,
      image: service.image || emptyForm.image,
      duration: service.duration,
      price: String(service.price),
      assignedStaff: [...(service.assignedStaff || [])],
      description: service.description,
      status: service.status || 'Active',
    })
    setErrors({})
    setFormOpen(true)
  }

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const toggleStaff = (name) => {
    const assignedStaff = form.assignedStaff.includes(name)
      ? form.assignedStaff.filter((item) => item !== name)
      : [...form.assignedStaff, name]
    setForm((current) => ({ ...current, assignedStaff }))
    setErrors((current) => {
      if (!assignedStaff.length) return { ...current, assignedStaff: 'Assign at least one staff member.' }
      if (!current.assignedStaff) return current
      const next = { ...current }
      delete next.assignedStaff
      return next
    })
  }

  const saveService = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }
    const record = {
      id: editing?.id || nextId(services),
      name: form.name.trim(),
      category: form.category,
      image: form.image.trim() || emptyForm.image,
      duration: form.duration.trim(),
      price: Number(form.price),
      assignedStaff: form.assignedStaff,
      description: form.description.trim(),
      status: form.status,
    }
    setServices((current) =>
      editing ? current.map((item) => (item.id === editing.id ? record : item)) : [record, ...current],
    )
    setFormOpen(false)
    setEditing(null)
  }

  const confirmDelete = () => {
    if (!deleteId) return
    setServices((current) => current.filter((item) => item.id !== deleteId))
    setDeleteId(null)
  }

  const columns = [
    {
      header: 'Service',
      render: (row) => (
        <div className="flex min-w-[260px] items-center gap-3">
          <img src={row.image} alt={row.name} className="h-12 w-12 rounded-control object-cover" />
          <div className="min-w-0">
            <p className="font-medium text-charcoal">{row.name}</p>
            <p className="mt-0.5 truncate text-xs text-charcoal/45">{row.description}</p>
          </div>
        </div>
      ),
    },
    { header: 'Category', render: (row) => <Badge tone="neutral">{row.category}</Badge> },
    {
      header: 'Duration',
      render: (row) => (
        <span className="inline-flex items-center gap-1.5">
          <Clock3 className="h-3.5 w-3.5 text-charcoal/40" />
          {row.duration}
        </span>
      ),
    },
    { header: 'Price', render: (row) => <span className="font-medium text-charcoal">{formatCurrency(row.price)}</span> },
    {
      header: 'Assigned staff',
      render: (row) => (
        <div className="max-w-[220px] whitespace-normal text-xs text-charcoal/60">
          {row.assignedStaff?.join(', ') || 'Unassigned'}
        </div>
      ),
    },
    { header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    {
      header: '',
      render: (row) => (
        <div className="flex items-center justify-end gap-2" onClick={(event) => event.stopPropagation()}>
          <Button variant="ghost" size="sm" onClick={() => openEdit(row)} aria-label={`Edit ${row.name}`}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setDeleteId(row.id)} aria-label={`Delete ${row.name}`}>
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Admin / Services"
        title="Services"
        description="Curate the treatments, pricing and team behind every Velora experience."
        actions={
          <Button leftIcon={Plus} onClick={openCreate}>
            Add service
          </Button>
        }
      />

      {loading ? (
        <div className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <Card key={item} className="space-y-3 p-5">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-8 w-16" />
              </Card>
            ))}
          </div>
          <Card className="p-6">
            <LoadingState label="Loading services" className="min-h-[280px] border-0 bg-transparent" />
          </Card>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="p-5">
                <p className="text-xs text-charcoal/45">{stat.label}</p>
                <p className="mt-3 font-display text-3xl text-charcoal">{stat.value}</p>
              </Card>
            ))}
          </div>

          <Card className="overflow-hidden">
            <div className="space-y-4 border-b border-charcoal/10 p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-3">
                  <Input
                    aria-label="Search services"
                    placeholder="Search by name or category"
                    leftIcon={Search}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="h-10 w-full py-0 text-xs sm:w-72"
                    containerClassName="w-full sm:w-auto"
                  />
                  <span className="inline-flex items-center gap-2 text-xs text-charcoal/45">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    {filtered.length} service{filtered.length === 1 ? '' : 's'}
                  </span>
                </div>
                <FilterSelect
                  label="Category filter"
                  value={category}
                  onChange={setCategory}
                  options={categories.map((item) => ({ value: item, label: item === 'all' ? 'All categories' : item }))}
                  className="w-full sm:w-44"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((item) => {
                  const active = category === item
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCategory(item)}
                      aria-pressed={active}
                      className={cn(

                        'rounded-full border px-4 py-2 text-xs font-medium transition-colors',
                        active
                          ? 'border-burgundy bg-burgundy text-white'
                          : 'border-charcoal/10 bg-white text-charcoal/65 hover:border-champagne/60 hover:text-charcoal',
                      )}
                    >
                      {item === 'all' ? 'All' : item}
                    </button>
                  )
                })}
              </div>
            </div>

            {filtered.length ? (
              <Table columns={columns} data={filtered} />
            ) : (
              <div className="p-5">
                <EmptyState
                  title="No services found"
                  description="Try adjusting your search or category filter, or add a new service."
                  action={
                    <Button variant="outline" onClick={() => { setQuery(''); setCategory('all') }}>
                      Clear filters
                    </Button>
                  }
                />
              </div>
            )}
          </Card>
        </>
      )}

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? 'Edit service' : 'Add service'}
        description={editing ? `Update details for ${editing.name}.` : 'Create a new service for your salon menu.'}
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button type="submit" form={FORM_ID}>{editing ? 'Save changes' : 'Add service'}</Button>
          </>
        }
      >
        <form id={FORM_ID} onSubmit={saveService} noValidate className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Service name"
            value={form.name}
            onChange={(event) => updateForm('name', event.target.value)}
            error={errors.name}
            placeholder="Signature Cut & Style"
          />
          <Select
            label="Category"
            value={form.category}
            onChange={(event) => updateForm('category', event.target.value)}
            options={CATEGORY_OPTIONS.map((item) => ({ value: item, label: item }))}
            placeholder="Select category"
            error={errors.category}
          />
          <Input
            label="Duration"
            value={form.duration}
            onChange={(event) => updateForm('duration', event.target.value)}
            error={errors.duration}
            placeholder="60 min"
          />
          <Input
            label="Price"
            type="number"
            min="0"
            step="1"
            value={form.price}
            onChange={(event) => updateForm('price', event.target.value)}
            error={errors.price}
            placeholder="95"
          />
          <Input
            label="Image path"
            value={form.image}
            onChange={(event) => updateForm('image', event.target.value)}
            placeholder="/images/service-hair-styling.jpg"
            containerClassName="sm:col-span-2"
          />
          <Select
            label="Status"
            value={form.status}
            onChange={(event) => updateForm('status', event.target.value)}
            options={STATUS_OPTIONS.map((item) => ({ value: item, label: item }))}
            error={errors.status}
          />
          <div className="sm:col-span-2">
            <p className="field-label">Assigned staff</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {adminStaff.map((member) => {
                const checked = form.assignedStaff.includes(member.name)
                return (
                  <label
                    key={member.id}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-control border px-4 py-3 text-sm transition-colors',
                      checked ? 'border-champagne/60 bg-champagne/10 text-charcoal' : 'border-charcoal/10 bg-white text-charcoal/70',
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleStaff(member.name)}
                      className="h-4 w-4 accent-burgundy"
                    />
                    <span className="inline-flex items-center gap-2">
                      <Users className="h-3.5 w-3.5 text-charcoal/40" />
                      {member.name}
                    </span>
                  </label>
                )
              })}
            </div>
            {errors.assignedStaff && <p className="mt-1.5 text-xs text-red-600">{errors.assignedStaff}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="service-description" className="field-label">Description</label>
            <textarea
              id="service-description"
              rows={4}
              value={form.description}
              onChange={(event) => updateForm('description', event.target.value)}
              placeholder="Describe the experience, outcome and details."
              className={cn('field-control resize-none', errors.description && 'border-red-400 focus:border-red-400 focus:ring-red-100')}
            />
            {errors.description && <p className="mt-1.5 text-xs text-red-600">{errors.description}</p>}
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(deleting)}
        onClose={() => setDeleteId(null)}
        title="Delete service?"
        description="This removes the service from your admin menu. This action is local to your demo data."
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Keep service</Button>
            <Button onClick={confirmDelete}>Delete service</Button>
          </>
        }
      >
        {deleting && (
          <div className="flex items-center gap-4 rounded-control border border-charcoal/10 bg-ivory/60 p-4">
            <img src={deleting.image} alt={deleting.name} className="h-14 w-14 rounded-control object-cover" />
            <div>
              <p className="font-medium text-charcoal">{deleting.name}</p>
              <p className="mt-1 text-xs text-charcoal/50">{deleting.category} · {formatCurrency(deleting.price)}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
