import { coupons } from '../data/coupons.js'
import { products } from '../data/products.js'
import { getCouponStatus } from '../utils/calculateTotals.js'
import { formatMoney } from '../utils/formatMoney.js'

export const emptyBagState = {
  lines: [],
  couponCode: null,
  couponNotice: null,
}

export function getLineId(productId, size, colour) {
  return `${productId}|${size}|${colour}`
}

export function getSubtotal(lines) {
  return lines.reduce((subtotal, line) => {
    const product = products.find((item) => item.id === line.productId)
    return product ? subtotal + product.price * line.qty : subtotal
  }, 0)
}

function getCoupon(code) {
  return coupons.find((coupon) => coupon.code === code) || null
}

function isValidVariant(productId, size, colour) {
  const product = products.find((item) => item.id === productId)
  return Boolean(product && product.variants.sizes.includes(size) && product.variants.colours.includes(colour))
}

function clampQty(qty) {
  if (!Number.isFinite(qty)) return 1
  return Math.min(10, Math.max(1, Math.round(qty)))
}

function createRemovalNotice(coupon, subtotal) {
  const status = getCouponStatus(coupon, subtotal)
  if (status.reason.startsWith('Expired on ')) return `${coupon.code} was removed: it has expired.`

  return `${coupon.code} was removed: add ${formatMoney(Math.max(0, coupon.minOrder - subtotal))} more to use it.`
}

export function revalidateCoupon(state) {
  if (!state.couponCode) return state

  const coupon = getCoupon(state.couponCode)
  const subtotal = getSubtotal(state.lines)
  if (coupon && getCouponStatus(coupon, subtotal).eligible) return state

  return {
    ...state,
    couponCode: null,
    couponNotice: coupon ? createRemovalNotice(coupon, subtotal) : 'Your saved coupon was removed because it is no longer available.',
  }
}

function withChangedLines(state, lines) {
  return revalidateCoupon({ ...state, lines })
}

export function bagReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { productId, size, colour } = action.payload
      if (!isValidVariant(productId, size, colour)) return state
      const lineId = getLineId(productId, size, colour)
      const existingLine = state.lines.find((line) => line.lineId === lineId)

      if (existingLine) {
        return withChangedLines(state, state.lines.map((line) => (
          line.lineId === lineId ? { ...line, qty: Math.min(10, line.qty + 1) } : line
        )))
      }

      return withChangedLines(state, [...state.lines, { lineId, productId, size, colour, qty: 1 }])
    }

    case 'SET_QTY': {
      const qty = clampQty(action.payload.qty)
      return withChangedLines(state, state.lines.map((line) => (
        line.lineId === action.payload.lineId ? { ...line, qty } : line
      )))
    }

    case 'REMOVE_ITEM':
      return withChangedLines(state, state.lines.filter((line) => line.lineId !== action.payload.lineId))

    case 'CHANGE_VARIANT': {
      const currentLine = state.lines.find((line) => line.lineId === action.payload.lineId)
      if (!currentLine) return state
      if (!isValidVariant(currentLine.productId, action.payload.size, action.payload.colour)) return state

      const newLineId = getLineId(currentLine.productId, action.payload.size, action.payload.colour)
      if (newLineId === currentLine.lineId) return state

      const matchingLine = state.lines.find((line) => line.lineId === newLineId)
      if (matchingLine) {
        const lines = state.lines
          .filter((line) => line.lineId !== currentLine.lineId)
          .map((line) => line.lineId === newLineId
            ? { ...line, qty: Math.min(10, line.qty + currentLine.qty) }
            : line)
        return withChangedLines(state, lines)
      }

      return withChangedLines(state, state.lines.map((line) => (
        line.lineId === currentLine.lineId
          ? { ...line, lineId: newLineId, size: action.payload.size, colour: action.payload.colour }
          : line
      )))
    }

    case 'APPLY_COUPON': {
      const coupon = getCoupon(action.payload.code)
      if (!coupon || !getCouponStatus(coupon, getSubtotal(state.lines)).eligible) return state

      return { ...state, couponCode: coupon.code, couponNotice: null }
    }

    case 'REMOVE_COUPON':
      return { ...state, couponCode: null, couponNotice: null }

    case 'DISMISS_NOTICE':
      return { ...state, couponNotice: null }

    case 'CLEAR_BAG':
      return { ...emptyBagState }

    default:
      return state
  }
}
