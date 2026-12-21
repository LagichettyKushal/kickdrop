import assert from 'node:assert/strict'
import test from 'node:test'
import { buildOrderRecord, getPaymentLabel, isValidOrderRecord } from './buildOrderRecord.js'

const lines = [{ name: 'Volt Runner', brand: 'Strideline', image: '/images/volt-runner.webp', category: 'Running', size: '8', colour: 'Lime', qty: 1, price: 3499 }, { name: 'Crew Socks 3-Pack', brand: 'Padwell', image: '/images/crew-socks-3-pack.webp', category: 'Accessories', size: 'M', colour: 'Mixed', qty: 2, price: 349 }]
const base = { orderId: 'KD-ABCDEFG1', placedAt: '2026-12-20T03:12:00.000Z', lines, totals: { totalMRP: 7197, productDiscount: 2999, couponDiscount: 100, deliveryFee: 0, payable: 4098 }, addressSummary: 'Aarav Sharma, Hyderabad 500081' }

test('builds shoe and accessory snapshots with correctly formatted sizes', () => { const order = buildOrderRecord({ ...base, payment: { method: 'upi', upiId: 'test@upi' }, coupon: { code: 'KICK100' } }); assert.equal(order.items[0].size, 'UK 8'); assert.equal(order.items[1].size, 'M'); assert.equal(order.totals.couponCode, 'KICK100'); assert.equal(order.paymentLabel, 'UPI (test@upi)') })
test('supports an order without a coupon', () => { assert.equal(buildOrderRecord({ ...base, payment: { method: 'cod' }, coupon: null }).totals.couponCode, null) })
test('creates safe labels for card, UPI, net banking and COD', () => { assert.equal(getPaymentLabel({ method: 'card', card: { number: '4242 4242 4242 4242' } }), 'Card ending 4242'); assert.equal(getPaymentLabel({ method: 'upi', upiId: 'test@upi' }), 'UPI (test@upi)'); assert.equal(getPaymentLabel({ method: 'netbanking', bank: 'HDFC Bank' }), 'Net banking (HDFC Bank)'); assert.equal(getPaymentLabel({ method: 'cod' }), 'Cash on delivery') })
test('never stores a full card number and produces a valid success record', () => { const order = buildOrderRecord({ ...base, payment: { method: 'card', card: { number: '4242 4242 4242 4242' } }, coupon: null }); assert.equal(order.paymentLabel, 'Card ending 4242'); assert.equal(JSON.stringify(order).includes('4242 4242 4242 4242'), false); assert.equal(isValidOrderRecord(order), true) })
