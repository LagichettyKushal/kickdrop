import { coupons } from '../data/coupons.js'
import { getCouponStatus } from './calculateTotals.js'
import { formatMoney } from './formatMoney.js'

export function validateCouponCode(code, subtotal, now = new Date()) {
  const normalizedCode = code.trim().toUpperCase()

  if (!normalizedCode) {
    return { ok: false, message: 'Enter a coupon code.', coupon: null }
  }

  const coupon = coupons.find((item) => item.code === normalizedCode)
  if (!coupon) {
    return { ok: false, message: "That code doesn't exist. Check the spelling and try again.", coupon: null }
  }

  const status = getCouponStatus(coupon, subtotal, now)
  if (!status.eligible) {
    if (status.reason.startsWith('Expired on ')) {
      return { ok: false, message: `${coupon.code} expired on ${status.reason.replace('Expired on ', '')}.`, coupon: null }
    }

    return { ok: false, message: `Add ${formatMoney(Math.max(0, coupon.minOrder - subtotal))} more to use ${coupon.code}.`, coupon: null }
  }

  return { ok: true, message: '', coupon }
}
