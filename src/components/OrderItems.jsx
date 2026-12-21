import { useState } from 'react'
import { formatMoney } from '../utils/formatMoney.js'
import { formatSize } from '../utils/formatSize.js'

function OrderItems({ order }) {
  return <section className="order-items"><h2>What’s in the drop</h2><div className="success-items">{order.items.map((item, index) => <SuccessItem item={item} key={`${item.name}-${index}`} />)}</div><dl className="success-breakdown"><div><dt>Total MRP</dt><dd>{formatMoney(order.totals.totalMRP)}</dd></div><div><dt>Product discount</dt><dd>−{formatMoney(order.totals.productDiscount)}</dd></div>{order.totals.couponCode && <div><dt>Coupon discount <small>({order.totals.couponCode})</small></dt><dd>−{formatMoney(order.totals.couponDiscount)}</dd></div>}<div><dt>Delivery fee</dt><dd>{order.totals.deliveryFee === 0 ? 'FREE' : formatMoney(order.totals.deliveryFee)}</dd></div><div className="success-total"><dt>{order.paymentLabel === 'Cash on delivery' ? 'Amount to pay on delivery' : 'Amount paid'}</dt><dd>{formatMoney(order.totals.payable)}</dd></div></dl></section>
}

function SuccessItem({ item }) {
  const [image, setImage] = useState(item.image)
  function usePlaceholder(event) {
    if (event.currentTarget.dataset.fallback) return
    event.currentTarget.dataset.fallback = 'true'
    setImage('/placeholder-shoe.svg')
  }
  return <div className="success-item"><img className={item.imageFix ? 'image-fix' : undefined} src={image} alt={`${item.name} product`} onError={usePlaceholder} /><div><strong>{item.name}</strong><span>{item.brand}</span><small>{formatSize(item, item.size)} / {item.colour} · Qty {item.qty}</small></div><b>{formatMoney(item.lineTotal)}</b></div>
}

export default OrderItems
