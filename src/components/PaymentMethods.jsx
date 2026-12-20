import { useEffect, useMemo, useState } from 'react'
import CardForm from './CardForm'
import NetBankingForm from './NetBankingForm'
import UpiForm from './UpiForm'
import { isCodAllowed } from '../utils/payment.js'

function PaymentMethods({ payable, disabled, onStateChange, onCodUnavailable }) {
  const codAllowed = isCodAllowed(payable)
  const [method, setMethod] = useState('upi')
  const [upiId, setUpiId] = useState('')
  const [upiValid, setUpiValid] = useState(false)
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', name: '' })
  const [cardValid, setCardValid] = useState(false)
  const [bank, setBank] = useState('')
  const [codMessage, setCodMessage] = useState('')
  useEffect(() => { if (!codAllowed && method === 'cod') { setMethod('upi'); setCodMessage('Cash on delivery is only available for orders under ₹5,000, so we switched you to UPI.') ; onCodUnavailable?.() } }, [codAllowed, method, onCodUnavailable])
  const valid = useMemo(() => method === 'upi' ? upiValid : method === 'card' ? cardValid : method === 'netbanking' ? Boolean(bank) : codAllowed, [method, upiValid, cardValid, bank, codAllowed])
  useEffect(() => onStateChange({ method, valid, upiId, card, bank }), [method, valid, upiId, card, bank, onStateChange])
  function selectMethod(next) { if (next === 'cod' && !codAllowed) return; setMethod(next); setCodMessage('') }
  return <section className="payment-methods"><h2>Payment method</h2>{codMessage && <p className="polite-message" role="status">{codMessage}</p>}<div className="method-tabs" role="radiogroup" aria-label="Payment method">{[['upi', 'UPI'], ['card', 'Card'], ['netbanking', 'Net banking'], ['cod', 'Cash on delivery']].map(([value, label]) => <label key={value} className={method === value ? 'selected' : ''}><input type="radio" name="payment-method" checked={method === value} onChange={() => selectMethod(value)} disabled={disabled || (value === 'cod' && !codAllowed)} />{label}{value === 'cod' && !codAllowed && <small>Available for orders under ₹5,000</small>}</label>)}</div>{method === 'upi' && <UpiForm value={upiId} onChange={setUpiId} disabled={disabled} onValidity={setUpiValid} />}{method === 'card' && <CardForm values={card} onChange={(key, value) => setCard((current) => ({ ...current, [key]: value }))} disabled={disabled} onValidity={setCardValid} />}{method === 'netbanking' && <NetBankingForm value={bank} onChange={setBank} disabled={disabled} />}{method === 'cod' && <p className="cod-note">Pay cash when your KICKDROP order arrives.</p>}</section>
}

export default PaymentMethods
