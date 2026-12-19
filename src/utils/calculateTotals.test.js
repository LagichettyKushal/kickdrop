import assert from 'node:assert/strict'
import test from 'node:test'
import { coupons } from '../data/coupons.js'
import { calculateTotals, getBestCoupon, getCouponDiscount, getCouponStatus } from './calculateTotals.js'

const fixedNow = new Date('2026-12-19T12:00:00')
const findCoupon = (code) => coupons.find((coupon) => coupon.code === code)

test('an empty bag has zero totals and no delivery fee', () => {
  assert.deepEqual(calculateTotals([], null), { totalMRP: 0, subtotal: 0, itemCount: 0, productDiscount: 0, couponDiscount: 0, deliveryFee: 0, freeDeliveryGap: 0, payable: 0 })
})

test('a ₹349 subtotal has ₹49 delivery and a ₹651 free-delivery gap', () => {
  const totals = calculateTotals([{ price: 349, mrp: 599, qty: 1 }], null)
  assert.equal(totals.deliveryFee, 49)
  assert.equal(totals.freeDeliveryGap, 651)
})

test('delivery is charged at ₹999 and free at ₹1,000', () => {
  assert.equal(calculateTotals([{ price: 999, mrp: 999, qty: 1 }], null).deliveryFee, 49)
  assert.equal(calculateTotals([{ price: 1000, mrp: 1000, qty: 1 }], null).deliveryFee, 0)
})

test('a flat coupon below its minimum order gives no discount', () => {
  assert.equal(calculateTotals([{ price: 799, mrp: 999, qty: 1 }], findCoupon('DROP200')).couponDiscount, 0)
})

test('a percentage coupon respects its cap', () => {
  assert.equal(calculateTotals([{ price: 4000, mrp: 5000, qty: 1 }], findCoupon('DROP15')).couponDiscount, 300)
})

test('a percentage coupon rounds down', () => {
  assert.equal(getCouponDiscount(findCoupon('SOLE10'), 555, fixedNow), 55)
})

test('an expired coupon is unavailable with a clear expiry reason', () => {
  const status = getCouponStatus(findCoupon('OLDDROP'), 2000, fixedNow)
  assert.equal(status.eligible, false)
  assert.equal(status.reason, 'Expired on 30 Nov 2026')
})

test('an eligible coupon returns an empty status reason', () => {
  assert.deepEqual(getCouponStatus(findCoupon('SOLE10'), 500, fixedNow), { eligible: true, reason: '' })
})

test('a coupon remains valid through the final millisecond of its expiry date', () => {
  const coupon = findCoupon('SOLE10')
  assert.equal(getCouponStatus(coupon, 500, new Date('2027-06-30T23:59:59.999')).eligible, true)
  assert.equal(getCouponStatus(coupon, 500, new Date('2027-07-01T00:00:00.000')).eligible, false)
})

test('a flat coupon can never discount more than the subtotal', () => {
  const smallFlatCoupon = { code: 'TEST', type: 'flat', value: 500, minOrder: 0, expiresOn: '2027-06-30' }
  assert.equal(getCouponDiscount(smallFlatCoupon, 349, fixedNow), 349)
})

test('payable always equals subtotal minus coupon discount plus delivery', () => {
  const totals = calculateTotals([{ price: 1799, mrp: 2499, qty: 1 }], findCoupon('DROP15'))
  assert.equal(totals.payable, totals.subtotal - totals.couponDiscount + totals.deliveryFee)
})

test('the best eligible coupon has the highest discount', () => {
  assert.equal(getBestCoupon(coupons, 2500, fixedNow).code, 'DROP15')
})
