import { useState } from 'react'
import { formatMoney } from '../utils/formatMoney.js'

function formatDate(dateString) {
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${dateString}T00:00:00`))
}

function CouponCard({ item, onApply, onRemove, onCopy }) {
  const { coupon, status, discount, applied } = item
  const [termsOpen, setTermsOpen] = useState(false)
  const termsId = `terms-${coupon.code}`

  return (
    <article className={`coupon-card ${status.eligible ? '' : 'is-unavailable'}`}>
      {item.best && <span className="best-offer">Best offer</span>}
      <div className="coupon-ticket"><code>{coupon.code}</code><button className="copy-code" type="button" onClick={() => onCopy(coupon.code)}>Copy</button></div>
      <h2>{coupon.title}</h2>
      <p className="coupon-description">{coupon.description}</p>
      <p className="coupon-rule">{coupon.type === 'flat' ? `Flat ${formatMoney(coupon.value)} off` : `${coupon.value}% off, up to ${formatMoney(coupon.maxDiscount)}`}</p>
      <div className="coupon-meta"><span>Min order {formatMoney(coupon.minOrder)}</span><span>Valid till {formatDate(coupon.expiresOn)}</span></div>
      {status.eligible ? <p className="coupon-saving">You save {formatMoney(discount)} on this order</p> : <p className="coupon-unavailable-reason">{status.reason}</p>}
      <div className="coupon-card-actions">
        {applied ? <><span className="applied-label">Applied</span><button className="coupon-remove" type="button" onClick={() => onRemove(coupon.code)}>Remove</button></> : status.eligible && <button className="button button-primary coupon-apply" type="button" aria-label={`Apply ${coupon.code}`} onClick={() => onApply(coupon.code)}>Apply</button>}
        <button className="terms-toggle" type="button" aria-expanded={termsOpen} aria-controls={termsId} onClick={() => setTermsOpen((open) => !open)}>Terms {termsOpen ? '−' : '+'}</button>
      </div>
      {termsOpen && <ul className="coupon-terms" id={termsId}><li>One coupon per order.</li><li>Valid on the discounted price before delivery.</li><li>Cannot be combined with another offer.</li></ul>}
    </article>
  )
}

export default CouponCard
