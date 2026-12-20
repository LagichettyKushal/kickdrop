import { getCouponDiscount, getCouponStatus } from './calculateTotals.js'

export function groupCoupons(coupons, subtotal, appliedCouponCode = null, now = new Date()) {
  const grouped = coupons.map((coupon) => {
    const status = getCouponStatus(coupon, subtotal, now)
    return {
      coupon,
      status,
      discount: getCouponDiscount(coupon, subtotal, now),
      applied: coupon.code === appliedCouponCode,
    }
  })

  return {
    available: grouped.filter((item) => item.status.eligible).sort((a, b) => b.discount - a.discount),
    unavailable: grouped.filter((item) => !item.status.eligible),
  }
}
