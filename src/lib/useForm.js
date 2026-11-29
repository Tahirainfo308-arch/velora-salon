import { useCallback, useMemo, useState } from 'react'

export function useForm({ schema, resolver, defaultValues = {} } = {}) {
  const activeSchema = schema || resolver?.schema || null
  const [values, setValues] = useState(defaultValues)
  const [errors, setErrors] = useState({})

  const setValue = useCallback((name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }, [])

  const register = useCallback(
    (name) => ({
      name,
      value: values[name] ?? '',
      onChange: (event) => {
        const target = event.target
        const value = target.type === 'checkbox' ? target.checked : target.value
        setValue(name, value)
      },
      onBlur: () => {
        const validate = activeSchema?.fields?.[name]
        if (!validate) return
        const message = validate(values[name], values)
        setErrors((current) => ({ ...current, [name]: message ? { message } : undefined }))
      },
    }),
    [activeSchema, setValue, values],
  )

  const handleSubmit = useCallback(
    (onValid) => (event) => {
      if (event && typeof event.preventDefault === 'function') event.preventDefault()
      const result = activeSchema
        ? activeSchema.safeParse(values)
        : { success: true, data: values }

      if (!result.success) {
        setErrors(result.errors)
        return
      }

      setErrors({})
      onValid(result.data, event)
    },
    [activeSchema, values],
  )

  const reset = useCallback((nextValues = defaultValues) => {
    setValues(nextValues)
    setErrors({})
  }, [defaultValues])

  const getValues = useCallback(() => values, [values])
  const watch = useCallback((name) => (name ? values[name] : values), [values])

  return useMemo(
    () => ({
      register,
      handleSubmit,
      reset,
      setValue,
      getValues,
      watch,
      formState: { errors },
    }),
    [register, handleSubmit, reset, setValue, getValues, watch, errors],
  )
}
