import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CouponCard from '../components/CouponCard'
import CouponEntry from '../components/CouponEntry'
import { coupons } from '../data/coupons.js'
import { useBag } from '../state/BagContext'
import { getBestCoupon } from '../utils/calculateTotals.js'
import { formatMoney } from '../utils/formatMoney.js'
import { groupCoupons } from '../utils/groupCoupons.js'
import '../styles/coupons.css'

function Coupons() {
  const navigate = useNavigate()
  const { totals, coupon, couponNotice, applyCoupon, removeCoupon, dismissNotice, lines } = useBag()
  const [copiedMessage, setCopiedMessage] = useState('')
  const copiedMessageRef = useRef(null)
  const grouped = useMemo(() => groupCoupons(coupons, totals.subtotal, coupon?.code), [totals.subtotal, coupon?.code])
  const bestCoupon = useMemo(() => getBestCoupon(coupons, totals.subtotal), [totals.subtotal])

  const available = grouped.available.map((item) => ({ ...item, best: bestCoupon?.code === item.coupon.code }))

  function handleApply(code) {
    const result = applyCoupon(code)
    if (result.ok) navigate('/bag')
    return result
  }

  async function copyCode(code) {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedMessage(`Code ${code} copied`)
      if (copiedMessageRef.current) copiedMessageRef.current.textContent = `Code ${code} copied`
    } catch {
      setCopiedMessage('Copy unavailable. Select the code to copy it.')
    }
  }

  return (
    <section className="coupons-page">
      <header className="coupons-heading"><div><p className="eyebrow">03 / OFFERS</p><h1>Coupons</h1><p>Your order: <strong>{formatMoney(totals.subtotal)}</strong></p></div><Link className="back-link" to="/bag">← Back to bag</Link></header>
      {couponNotice && <div className="coupon-page-notice" role="status"><span>{couponNotice}</span><button type="button" onClick={dismissNotice}>Dismiss</button></div>}
      <CouponEntry onApply={handleApply} />
      {lines.length === 0 && <div className="coupon-empty-message"><p>Add something to your bag to see which offers apply.</p><Link className="button button-primary" to="/">Browse the drop</Link></div>}
      <CouponSection title="Available" count={available.length} items={available} onApply={handleApply} onRemove={removeCoupon} onCopy={copyCode} emptyMessage="Nothing unlocked yet. Add a few more items to see offers." />
      <CouponSection title="Unavailable" count={grouped.unavailable.length} items={grouped.unavailable} onApply={handleApply} onRemove={removeCoupon} onCopy={copyCode} emptyMessage="All current offers are unlocked." />
      <div className="sr-only" aria-live="polite" ref={copiedMessageRef}>{copiedMessage}</div>
    </section>
  )
}

function CouponSection({ title, count, items, onApply, onRemove, onCopy, emptyMessage }) {
  return <section className="coupon-section" aria-labelledby={`${title.toLowerCase()}-coupons`}><div className="coupon-section-heading"><h2 id={`${title.toLowerCase()}-coupons`}>{title}</h2><span>{count}</span></div>{items.length ? <div className="coupon-grid">{items.map((item) => <CouponCard key={item.coupon.code} item={item} onApply={onApply} onRemove={onRemove} onCopy={onCopy} />)}</div> : <p className="coupon-section-empty">{emptyMessage}</p>}</section>
}

export default Coupons
