import { useState } from 'react'
import { validatePhone, validatePincode } from '../utils/payment.js'

const initial = { name: '', phone: '', pincode: '', line: '', city: '', state: '' }

function AddressForm({ onSave, disabled = false }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const fields = { name: 'full name', phone: 'phone', pincode: 'pincode', line: 'address line', city: 'city', state: 'state' }

  function validateField(key, value) {
    if (!value.trim()) return 'This field is required.'
    if (key === 'phone') return validatePhone(value).valid ? '' : validatePhone(value).message
    if (key === 'pincode') return validatePincode(value).valid ? '' : validatePincode(value).message
    return ''
  }

  function change(key, value) { setForm((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: '' })) }
  function blur(key) { setErrors((current) => ({ ...current, [key]: validateField(key, form[key]) })) }
  function submit(event) { event.preventDefault(); const nextErrors = Object.fromEntries(Object.keys(fields).map((key) => [key, validateField(key, form[key])])); setErrors(nextErrors); if (!Object.values(nextErrors).some(Boolean)) { onSave(form); setForm(initial) } }

  return <form className="address-form" onSubmit={submit} noValidate>{Object.entries(fields).map(([key, label]) => <label key={key}>{label[0].toUpperCase() + label.slice(1)}<input value={form[key]} onChange={(event) => change(key, event.target.value)} onBlur={() => blur(key)} disabled={disabled} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `${key}-error` : undefined} />{errors[key] && <span className="field-error" id={`${key}-error`}>{errors[key]}</span>}</label>)}<button className="button button-primary" type="submit" disabled={disabled}>Save address</button></form>
}

export default AddressForm
