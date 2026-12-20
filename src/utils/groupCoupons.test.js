import assert from 'node:assert/strict'
import test from 'node:test'
import { coupons } from '../data/coupons.js'
import { groupCoupons } from './groupCoupons.js'

const now = new Date('2026-12-20T10:00:00')

test('available coupons sort by highest saving first', () => {
  const { available } = groupCoupons(coupons, 6500, null, now)
  assert.deepEqual(available.map(({ coupon }) => coupon.code), ['BIG500', 'DROP15', 'DROP200', 'SOLE10', 'KICK100'])
})

test('an empty bag places every coupon in unavailable', () => {
  const result = groupCoupons(coupons, 0, null, now)
  assert.equal(result.available.length, 0)
  assert.equal(result.unavailable.length, coupons.length)
})

test('an expired coupon is unavailable with its expiry reason', () => {
  const result = groupCoupons(coupons, 2000, null, now)
  const oldDrop = result.unavailable.find(({ coupon }) => coupon.code === 'OLDDROP')
  assert.equal(oldDrop.status.reason, 'Expired on 30 Nov 2026')
})

test('the applied coupon remains in the eligible group and is marked applied', () => {
  const result = groupCoupons(coupons, 1500, 'DROP15', now)
  const applied = result.available.find(({ coupon }) => coupon.code === 'DROP15')
  assert.equal(applied.applied, true)
})
