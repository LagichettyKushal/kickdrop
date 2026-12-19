import { formatMoney } from './formatMoney.js'

function getExpiryEnd(expiresOn) {
  return new Date(`${expiresOn}T23:59:59.999`)
}

function formatExpiryDate(expiresOn) {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${expiresOn}T00:00:00`))
}

export function getCouponStatus(coupon, subtotal, now = new Date()) {
  if (!coupon) return { eligible: false, reason: '' }

  if (now > getExpiryEnd(coupon.expiresOn)) {
    return { eligible: false, reason: `Expired on ${formatExpiryDate(coupon.expiresOn)}` }
  }

  const gap = Math.max(0, coupon.minOrder - subtotal)
  if (gap > 0) {
    return { eligible: false, reason: `Add ${formatMoney(gap)} more to unlock` }
  }

  return { eligible: true, reason: '' }
}

export function getCouponDiscount(coupon, subtotal, now = new Date()) {
  const safeSubtotal = Math.max(0, subtotal)
  if (!coupon || !getCouponStatus(coupon, safeSubtotal, now).eligible) return 0

  if (coupon.type === 'flat') return Math.min(coupon.value, safeSubtotal)

  if (coupon.type === 'percent') {
    const percentageDiscount = Math.floor((safeSubtotal * coupon.value) / 100)
    return Math.min(percentageDiscount, coupon.maxDiscount, safeSubtotal)
  }

  return 0
}

export function calculateTotals(items, coupon) {
  const totals = items.reduce((runningTotals, item) => {
    const qty = Math.max(0, item.qty)
    const price = Math.max(0, item.price)
    const mrp = Math.max(0, item.mrp)

    return {
      totalMRP: runningTotals.totalMRP + mrp * qty,
      subtotal: runningTotals.subtotal + price * qty,
      itemCount: runningTotals.itemCount + qty,
    }
  }, { totalMRP: 0, subtotal: 0, itemCount: 0 })

  const productDiscount = Math.max(0, totals.totalMRP - totals.subtotal)
  const couponDiscount = getCouponDiscount(coupon, totals.subtotal)
  const deliveryFee = totals.subtotal === 0 || totals.subtotal > 999 ? 0 : 49
  const freeDeliveryGap = totals.subtotal === 0 || totals.subtotal > 999 ? 0 : 1000 - totals.subtotal
  const payable = Math.max(0, totals.subtotal - couponDiscount + deliveryFee)

  return { ...totals, productDiscount, couponDiscount, deliveryFee, freeDeliveryGap, payable }
}

export function getBestCoupon(coupons, subtotal, now = new Date()) {
  return coupons.reduce((bestCoupon, coupon) => {
    const discount = getCouponDiscount(coupon, subtotal, now)
    const bestDiscount = bestCoupon ? getCouponDiscount(bestCoupon, subtotal, now) : 0

    return discount > bestDiscount ? coupon : bestCoupon
  }, null)
}
