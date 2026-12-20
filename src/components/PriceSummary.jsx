import { Link } from 'react-router-dom'
import { formatMoney } from '../utils/formatMoney.js'
import FreeDeliveryProgress from './FreeDeliveryProgress'

function PriceSummary({ totals, coupon, couponNotice, onRemoveCoupon, onDismissNotice }) {
  const savings = totals.productDiscount + totals.couponDiscount

  return (
    <aside className="price-summary" aria-label="Price summary">
      {couponNotice && <div className="coupon-notice" role="status"><span>{couponNotice}</span><button className="tap-target" type="button" onClick={onDismissNotice}>Dismiss</button></div>}
      <h2>THE NUMBERS</h2>
      <FreeDeliveryProgress totals={totals} />
      <dl className="summary-rows">
        <div><dt>Total MRP</dt><dd>{formatMoney(totals.totalMRP)}</dd></div>
        <div className="saving-row"><dt>Product discount</dt><dd>−{formatMoney(totals.productDiscount)}</dd></div>
        {coupon && <div className="saving-row"><dt>Coupon discount <small>({coupon.code})</small></dt><dd>−{formatMoney(totals.couponDiscount)}</dd></div>}
        <div><dt>Delivery fee</dt><dd className={totals.deliveryFee === 0 ? 'free-fee' : ''}>{totals.deliveryFee === 0 ? 'FREE' : formatMoney(totals.deliveryFee)}</dd></div>
      </dl>
      {coupon ? <div className="applied-coupon"><div><strong>{coupon.code}</strong><span>{coupon.title} · Saved {formatMoney(totals.couponDiscount)}</span></div><button className="bag-text-button tap-target" type="button" onClick={onRemoveCoupon}>Remove</button></div> : <Link className="coupon-link" to="/coupons">Have a coupon? <span>View offers →</span></Link>}
      <div className="summary-payable"><span>Amount payable</span><strong>{formatMoney(totals.payable)}</strong></div>
      {savings > 0 && <p className="summary-saving">You’re saving {formatMoney(savings)}</p>}
      <Link className="button button-primary checkout-button" to="/checkout">Checkout</Link>
    </aside>
  )
}

export default PriceSummary
