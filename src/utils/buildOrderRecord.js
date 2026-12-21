import { formatSize } from './formatSize.js'

export function getPaymentLabel(payment) {
  if (payment.method === 'upi') return `UPI (${payment.upiId?.trim() || 'Google Pay'})`
  if (payment.method === 'card') return `Card ending ${payment.card?.number?.replace(/\D/g, '').slice(-4)}`
  if (payment.method === 'netbanking') return `Net banking (${payment.bank})`
  return 'Cash on delivery'
}

export function buildOrderRecord({ orderId, placedAt, lines, totals, coupon, payment, addressSummary }) {
  return {
    orderId, placedAt,
    items: lines.map((line) => ({ name: line.name, brand: line.brand, image: line.image, imageFix: line.imageFix, category: line.category, size: formatSize(line, line.size), colour: line.colour, qty: line.qty, lineTotal: line.price * line.qty })),
    totals: { totalMRP: totals.totalMRP, productDiscount: totals.productDiscount, couponDiscount: totals.couponDiscount, couponCode: coupon?.code || null, deliveryFee: totals.deliveryFee, payable: totals.payable },
    paymentLabel: getPaymentLabel(payment), addressSummary,
  }
}

export function isValidOrderRecord(order) {
  return Boolean(order && typeof order === 'object' && /^KD-[A-Z0-9]{8}$/.test(order.orderId) && typeof order.placedAt === 'string' && Array.isArray(order.items) && order.totals && typeof order.totals.payable === 'number' && typeof order.paymentLabel === 'string' && typeof order.addressSummary === 'string')
}
