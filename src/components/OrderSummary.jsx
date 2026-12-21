import { useState } from 'react'
import { formatMoney } from '../utils/formatMoney.js'
import { formatSize } from '../utils/formatSize.js'

function OrderSummary({ lines, totals, coupon }) {
  const [open, setOpen] = useState(true)
  return <aside className="checkout-summary"><button className="summary-toggle" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>Order summary <span>{open ? '−' : '+'}</span></button>{open && <div className="summary-content"><div className="checkout-items">{lines.map((line) => <div className="checkout-item" key={line.lineId}><img src={line.image} alt="" /><span>{line.name}<small>{formatSize(line, line.size)} / {line.colour} · Qty {line.qty}</small></span><strong>{formatMoney(line.price * line.qty)}</strong></div>)}</div><dl className="checkout-totals"><div><dt>Total MRP</dt><dd>{formatMoney(totals.totalMRP)}</dd></div><div><dt>Product discount</dt><dd>−{formatMoney(totals.productDiscount)}</dd></div>{coupon && <div><dt>Coupon discount</dt><dd>−{formatMoney(totals.couponDiscount)}</dd></div>}<div><dt>Delivery fee</dt><dd>{totals.deliveryFee ? formatMoney(totals.deliveryFee) : 'FREE'}</dd></div><div className="checkout-payable"><dt>Amount payable</dt><dd>{formatMoney(totals.payable)}</dd></div></dl></div>}</aside>
}

export default OrderSummary
