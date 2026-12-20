import { useEffect, useState } from 'react'
import { detectCardBrand, formatCardNumber, formatExpiry, validateCardName, validateCardNumber, validateCvv, validateExpiry } from '../utils/payment.js'

function CardForm({ values, onChange, disabled, onValidity }) {
  const [touched, setTouched] = useState({})
  const validations = { number: validateCardNumber(values.number), expiry: validateExpiry(values.expiry), cvv: validateCvv(values.cvv), name: validateCardName(values.name) }
  const valid = Object.values(validations).every((item) => item.valid)
  useEffect(() => onValidity(valid), [valid, onValidity])
  function field(key, value) { onChange(key, value); setTouched((current) => ({ ...current, [key]: true })) }
  function input(key, label, value, formatter = (item) => item, props = {}) { const error = touched[key] && !validations[key].valid; return <label>{label}<input value={value} onChange={(event) => field(key, formatter(event.target.value))} onBlur={() => setTouched((current) => ({ ...current, [key]: true }))} disabled={disabled} aria-invalid={error} aria-describedby={error ? `${key}-error` : undefined} {...props} />{error && <span className="field-error" id={`${key}-error`}>{validations[key].message}</span>}</label> }
  return <div className="payment-fields"><p className="demo-note">Demo checkout: nothing is charged or stored. Try 4242 4242 4242 4242.</p>{input('number', 'Card number', values.number, formatCardNumber, { inputMode: 'numeric', autoComplete: 'cc-number' })}{detectCardBrand(values.number) && <span className="brand-badge">{detectCardBrand(values.number)}</span>}<div className="split-fields">{input('expiry', 'Expiry', values.expiry, formatExpiry, { inputMode: 'numeric', autoComplete: 'cc-exp', placeholder: 'MM/YY' })}{input('cvv', 'CVV', values.cvv, (value) => value.replace(/\D/g, '').slice(0, 3), { inputMode: 'numeric', type: 'password', autoComplete: 'cc-csc' })}</div>{input('name', 'Name on card', values.name, (value) => value, { autoComplete: 'cc-name' })}</div>
}

export default CardForm
