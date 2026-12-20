import assert from 'node:assert/strict'
import test from 'node:test'
import { getDeliveryProgress } from './deliveryProgress.js'

test('delivery progress is clamped between zero and one hundred percent', () => {
  assert.equal(getDeliveryProgress(-20), 0)
  assert.equal(getDeliveryProgress(500), 50)
  assert.equal(getDeliveryProgress(1000), 100)
  assert.equal(getDeliveryProgress(2500), 100)
})
