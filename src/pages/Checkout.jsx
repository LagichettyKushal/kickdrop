import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AddressSection from '../components/AddressSection'
import OrderSummary from '../components/OrderSummary'
import PayButton from '../components/PayButton'
import PaymentMethods from '../components/PaymentMethods'
import { useBag } from '../state/BagContext'
import { mockPay } from '../utils/payment.js'
import '../styles/checkout.css'

function Checkout() {
  const { lines, totals, coupon } = useBag()
  const navigate = useNavigate()
  const [addressId, setAddressId] = useState('aarav')
  const [addressSummary, setAddressSummary] = useState('Aarav Sharma, 12 MG Road, Hyderabad 500081')
  const [payment, setPayment] = useState({ method: 'upi', valid: false, upiId: '', card: {}, bank: '' })
  const [status, setStatus] = useState('idle')
  const [paymentError, setPaymentError] = useState('')
  const [addressError, setAddressError] = useState('')
  const processingRef = useRef(false)
  const mountedRef = useRef(true)
  useEffect(() => () => { mountedRef.current = false }, [])

  const handlePaymentState = useCallback((next) => setPayment(next), [])
  const hasAddress = Boolean(addressId)
  const missing = !hasAddress ? 'Choose a delivery address to continue' : !payment.valid ? (payment.method === 'upi' ? 'Enter a valid UPI ID to continue' : payment.method === 'card' ? 'Complete your card details to continue' : payment.method === 'netbanking' ? 'Choose a bank to continue' : '') : ''

  if (!lines.length) return <section className="checkout-empty page-placeholder"><p className="eyebrow">04 / SECURE CHECKOUT</p><h1>Your bag is empty.</h1><p>Add a pair before you check out.</p><Link className="button button-primary" to="/">Browse the drop</Link></section>

  async function pay() {
    if (processingRef.current || !payment.valid || !hasAddress) return
    processingRef.current = true; setStatus('processing'); setPaymentError('')
    const result = await mockPay({ method: payment.method, upiId: payment.upiId })
    if (!mountedRef.current) return
    processingRef.current = false
    if (!result.ok) { setStatus('idle'); setPaymentError(result.message); return }
    const paymentLabel = payment.method === 'upi' ? `UPI (${payment.upiId.trim() || 'Google Pay'})` : payment.method === 'card' ? `Card ending ${payment.card.number?.replace(/\D/g, '').slice(-4)}` : payment.method === 'netbanking' ? `Net banking (${payment.bank})` : 'Cash on delivery'
    const order = { orderId: `KD-${crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase()}`, placedAt: new Date().toISOString(), items: lines.map((line) => ({ name: line.name, brand: line.brand, image: line.image, imageFix: line.imageFix, category: line.category, size: formatSize(line, line.size), colour: line.colour, qty: line.qty, lineTotal: line.price * line.qty })), totals: { totalMRP: totals.totalMRP, productDiscount: totals.productDiscount, couponDiscount: totals.couponDiscount, couponCode: coupon?.code || null, deliveryFee: totals.deliveryFee, payable: totals.payable }, paymentLabel, addressSummary }
    try { localStorage.setItem('kickdrop:v1:lastOrder', JSON.stringify(order)) } catch { /* storage is optional */ }
    navigate('/success')
  }

  return <section className="checkout-page"><header className="checkout-heading"><div><p className="eyebrow">04 / SECURE CHECKOUT</p><h1>Checkout</h1></div><Link to="/bag">← Back to bag</Link></header>{paymentError && <div className="payment-error" role="alert"><span>{paymentError}</span><button type="button" onClick={pay}>Retry payment</button></div>}<div className="checkout-layout"><div className="checkout-form"><AddressSection selected={addressId} onSelect={setAddressId} onAddressChange={setAddressSummary} disabled={status === 'processing'} /><PaymentMethods payable={totals.payable} disabled={status === 'processing'} onStateChange={handlePaymentState} /><PayButton payable={totals.payable} method={payment.method} valid={payment.valid} hasAddress={hasAddress} status={status} missing={missing} onPay={pay} /></div><OrderSummary lines={lines} totals={totals} coupon={coupon} /></div>{status === 'processing' && <div className="processing-message" role="status">Processing your payment, please don’t close this page.</div>}<div className="checkout-mobile-pay"><PayButton payable={totals.payable} method={payment.method} valid={payment.valid} hasAddress={hasAddress} status={status} missing={missing} onPay={pay} /></div></section>
}

export default Checkout
