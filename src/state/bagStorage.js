import { products } from '../data/products.js'
import { emptyBagState, getLineId, revalidateCoupon } from './bagReducer.js'

export const BAG_STORAGE_KEY = 'kickdrop:v1:bag'

function getStorage() {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

function normalizeLines(lines) {
  const validLines = new Map()

  for (const line of lines) {
    const product = products.find((item) => item.id === line.productId)
    if (!product || !product.variants.sizes.includes(line.size) || !product.variants.colours.includes(line.colour)) continue
    if (!Number.isInteger(line.qty)) continue

    const lineId = getLineId(product.id, line.size, line.colour)
    const existing = validLines.get(lineId)
    const qty = Math.min(10, Math.max(1, line.qty))
    validLines.set(lineId, existing ? { ...existing, qty: Math.min(10, existing.qty + qty) } : { lineId, productId: product.id, size: line.size, colour: line.colour, qty })
  }

  return [...validLines.values()]
}

export function sanitizeBagState(savedState) {
  if (!savedState || typeof savedState !== 'object' || !Array.isArray(savedState.lines)) return { ...emptyBagState }

  const lines = normalizeLines(savedState.lines)
  const couponCode = typeof savedState.couponCode === 'string' ? savedState.couponCode : null
  const couponNotice = typeof savedState.couponNotice === 'string' ? savedState.couponNotice : null
  return revalidateCoupon({ lines, couponCode, couponNotice })
}

export function loadBagState(storage = getStorage()) {
  try {
    if (!storage) return { ...emptyBagState }
    const savedState = storage.getItem(BAG_STORAGE_KEY)
    if (!savedState) return { ...emptyBagState }
    return sanitizeBagState(JSON.parse(savedState))
  } catch {
    return { ...emptyBagState }
  }
}

export function saveBagState(state, storage = getStorage()) {
  try {
    if (storage) storage.setItem(BAG_STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Saving a bag is optional when browser storage is unavailable.
  }
}
