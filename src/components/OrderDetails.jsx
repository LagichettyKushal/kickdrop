import { useState } from 'react'
import { formatMoney } from '../utils/formatMoney.js'
import { formatDateTime } from '../utils/formatDate.js'
import { formatDeliveryRange } from '../utils/deliveryEstimate.js'

function OrderDetails({ order }) {
  const [copied, setCopied] = useState('')
  async function copyOrderId() { try { await navigator.clipboard.writeText(order.orderId); setCopied('Order ID copied') } catch { setCopied('Select the order ID to copy it.') } }
  const cod = order.paymentLabel === 'Cash on delivery'
  return <section className="order-details"><h2>Order details</h2><dl><div><dt>Order ID</dt><dd className="order-id"><code>{order.orderId}</code><button className="copy-order tap-target" type="button" onClick={copyOrderId}>Copy</button></dd></div><div><dt>{cod ? 'Amount to pay on delivery' : 'Amount paid'}</dt><dd className="detail-amount">{formatMoney(order.totals.payable)}</dd></div><div><dt>Payment method</dt><dd>{order.paymentLabel}</dd></div><div><dt>Date and time</dt><dd>{formatDateTime(order.placedAt)}</dd></div><div><dt>Delivery address</dt><dd>{order.addressSummary}</dd></div><div><dt>Estimated delivery</dt><dd>{formatDeliveryRange(order.deliveryEstimate)}</dd></div></dl><div className="sr-only" aria-live="polite">{copied}</div></section>
}

export default OrderDetails
