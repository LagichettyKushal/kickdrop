import assert from 'node:assert/strict'
import test from 'node:test'
import { bagReducer, emptyBagState, getLineId } from './bagReducer.js'
import { loadBagState, sanitizeBagState } from './bagStorage.js'
import { validateCouponCode } from '../utils/validateCouponCode.js'

const add = (state, productId, size, colour) => bagReducer(state, { type: 'ADD_ITEM', payload: { productId, size, colour } })
const apply = (state, code) => bagReducer(state, { type: 'APPLY_COUPON', payload: { code } })
const fixedNow = new Date('2026-12-19T12:00:00')

test('adding the same variant increments quantity while a different size makes a new line', () => {
  let state = add(emptyBagState, 'volt-runner', '8', 'Lime')
  state = add(state, 'volt-runner', '8', 'Lime')
  state = add(state, 'volt-runner', '9', 'Lime')

  assert.equal(state.lines.length, 2)
  assert.equal(state.lines.find((line) => line.size === '8').qty, 2)
  assert.equal(state.lines.find((line) => line.size === '9').qty, 1)
})

test('quantity is clamped between one and ten', () => {
  const lineId = getLineId('volt-runner', '8', 'Lime')
  let state = add(emptyBagState, 'volt-runner', '8', 'Lime')
  state = bagReducer(state, { type: 'SET_QTY', payload: { lineId, qty: 99 } })
  assert.equal(state.lines[0].qty, 10)
  state = bagReducer(state, { type: 'SET_QTY', payload: { lineId, qty: -2 } })
  assert.equal(state.lines[0].qty, 1)
})

test('removing a line removes only that line', () => {
  let state = add(emptyBagState, 'volt-runner', '8', 'Lime')
  state = add(state, 'tempo-knit', '8', 'Grey')
  state = bagReducer(state, { type: 'REMOVE_ITEM', payload: { lineId: getLineId('volt-runner', '8', 'Lime') } })
  assert.deepEqual(state.lines.map((line) => line.productId), ['tempo-knit'])
})

test('changing a variant to an existing variant merges quantities up to ten', () => {
  let state = add(emptyBagState, 'volt-runner', '8', 'Lime')
  state = add(state, 'volt-runner', '9', 'Lime')
  state = bagReducer(state, { type: 'SET_QTY', payload: { lineId: getLineId('volt-runner', '8', 'Lime'), qty: 7 } })
  state = bagReducer(state, { type: 'SET_QTY', payload: { lineId: getLineId('volt-runner', '9', 'Lime'), qty: 6 } })
  state = bagReducer(state, { type: 'CHANGE_VARIANT', payload: { lineId: getLineId('volt-runner', '8', 'Lime'), size: '9', colour: 'Lime' } })

  assert.equal(state.lines.length, 1)
  assert.equal(state.lines[0].qty, 10)
})

test('an applied coupon is removed with a notice when a line removal drops below its minimum', () => {
  let state = add(emptyBagState, 'alley-low', '8', 'Black')
  state = apply(state, 'DROP15')
  state = bagReducer(state, { type: 'REMOVE_ITEM', payload: { lineId: getLineId('alley-low', '8', 'Black') } })

  assert.equal(state.couponCode, null)
  assert.equal(state.couponNotice, 'DROP15 was removed: add ₹1,499 more to use it.')
})

test('an applied coupon stays when the remaining subtotal is still eligible', () => {
  let state = add(emptyBagState, 'alley-low', '8', 'Black')
  state = add(state, 'court-classic', '8', 'White')
  state = apply(state, 'DROP15')
  state = bagReducer(state, { type: 'REMOVE_ITEM', payload: { lineId: getLineId('court-classic', '8', 'White') } })

  assert.equal(state.couponCode, 'DROP15')
  assert.equal(state.couponNotice, null)
})

test('applying an expired or ineligible coupon is refused by the reducer', () => {
  let state = add(emptyBagState, 'crew-socks-3-pack', 'M', 'White')
  state = apply(state, 'OLDDROP')
  assert.equal(state.couponCode, null)
  state = apply(state, 'DROP15')
  assert.equal(state.couponCode, null)
})

test('applying a second eligible coupon replaces the first coupon', () => {
  let state = add(emptyBagState, 'alley-low', '8', 'Black')
  state = apply(state, 'KICK100')
  state = apply(state, 'DROP15')
  assert.equal(state.couponCode, 'DROP15')
  assert.equal(state.couponNotice, null)
})

test('clearing the bag resets lines, coupon, and notice', () => {
  let state = add(emptyBagState, 'alley-low', '8', 'Black')
  state = apply(state, 'KICK100')
  state = { ...state, couponNotice: 'Temporary note' }
  assert.deepEqual(bagReducer(state, { type: 'CLEAR_BAG' }), emptyBagState)
})

test('corrupted storage and invalid saved data safely fall back while unknown products are dropped', () => {
  const corruptedStorage = { getItem: () => '{not json' }
  assert.deepEqual(loadBagState(corruptedStorage), emptyBagState)

  const sanitized = sanitizeBagState({
    lines: [
      { productId: 'missing', size: '8', colour: 'Lime', qty: 1 },
      { productId: 'volt-runner', size: '8', colour: 'Lime', qty: 99 },
      { productId: 'volt-runner', size: '5', colour: 'Lime', qty: 1 },
    ],
    couponCode: null,
    couponNotice: null,
  })
  assert.deepEqual(sanitized.lines, [{ lineId: getLineId('volt-runner', '8', 'Lime'), productId: 'volt-runner', size: '8', colour: 'Lime', qty: 10 }])
})

test('coupon-code validation has clear messages for empty, unknown, expired, below-minimum, and valid codes', () => {
  assert.deepEqual(validateCouponCode('', 2000, fixedNow), { ok: false, message: 'Enter a coupon code.', coupon: null })
  assert.deepEqual(validateCouponCode('nope', 2000, fixedNow), { ok: false, message: "That code doesn't exist. Check the spelling and try again.", coupon: null })
  assert.deepEqual(validateCouponCode('olddrop', 2000, fixedNow), { ok: false, message: 'OLDDROP expired on 30 Nov 2026.', coupon: null })
  assert.deepEqual(validateCouponCode('drop15', 1000, fixedNow), { ok: false, message: 'Add ₹499 more to use DROP15.', coupon: null })
  assert.equal(validateCouponCode(' drop15 ', 1500, fixedNow).coupon.code, 'DROP15')
  assert.equal(validateCouponCode(' drop15 ', 1500, fixedNow).ok, true)
})
