import { useEffect, useState } from 'react'
import { validateUpiId } from '../utils/payment.js'

function UpiForm({ value, onChange, disabled, onValidity }) {
  const [blurred, setBlurred] = useState(false)
  const validation = validateUpiId(value)
  const [app, setApp] = useState('Google Pay')
  const inputValid = !value.trim() || validation.valid
  useEffect(() => onValidity(Boolean(app) && inputValid), [app, inputValid, onValidity])
  return <div className="payment-fields"><fieldset><legend>UPI app</legend><div className="choice-row">{['Google Pay', 'PhonePe', 'Paytm'].map((option) => <label key={option}><input type="radio" name="upi-app" checked={app === option} onChange={() => setApp(option)} disabled={disabled} />{option}</label>)}</div></fieldset><label>Enter UPI ID<input value={value} onChange={(event) => { onChange(event.target.value); if (blurred) setBlurred(true) }} onBlur={() => setBlurred(true)} disabled={disabled} aria-invalid={blurred && !inputValid} aria-describedby={blurred && !inputValid ? 'upi-error' : undefined} placeholder="name@bank" />{blurred && !inputValid && <span className="field-error" id="upi-error">{validation.message}</span>}</label></div>
}

export default UpiForm
