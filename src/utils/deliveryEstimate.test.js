import assert from 'node:assert/strict'
import test from 'node:test'
import { formatDeliveryRange, getEstimatedDelivery } from './deliveryEstimate.js'

test('estimates three to five days after a normal order date', () => {
  const estimate = getEstimatedDelivery('2026-12-20T10:00:00+05:30', 'UPI (test@upi)')
  assert.equal(formatDeliveryRange(estimate), 'Wed, 23 Dec 2026 – Fri, 25 Dec 2026')
})

test('estimates a range crossing a month and year end', () => {
  const estimate = getEstimatedDelivery('2026-12-29T10:00:00+05:30', 'UPI')
  assert.equal(formatDeliveryRange(estimate), 'Fri, 01 Jan 2027 – Sun, 03 Jan 2027')
})

test('returns a 2027 range for an order placed 29 December 2026', () => {
  const estimate = getEstimatedDelivery('2026-12-29T10:00:00+05:30', 'Card ending 4242')
  assert.equal(estimate.from.getFullYear(), 2027)
  assert.equal(estimate.to.getFullYear(), 2027)
})

test('returns null for an invalid placed date', () => {
  assert.equal(getEstimatedDelivery('invalid', 'UPI'), null)
})
