import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { coupons } from '../data/coupons.js'
import { products } from '../data/products.js'
import { calculateTotals } from '../utils/calculateTotals.js'
import { validateCouponCode } from '../utils/validateCouponCode.js'
import { bagReducer } from './bagReducer.js'
import { loadBagState, saveBagState } from './bagStorage.js'

const BagContext = createContext(null)

export function BagProvider({ children }) {
  const [state, dispatch] = useReducer(bagReducer, undefined, loadBagState)

  useEffect(() => {
    saveBagState(state)
  }, [state])

  const value = useMemo(() => {
    const lines = state.lines.map((line) => {
      const product = products.find((item) => item.id === line.productId)
      return { ...line, category: product.category, name: product.name, brand: product.brand, image: product.image, imageFix: product.imageFix, alt: product.alt, price: product.price, mrp: product.mrp, variants: product.variants, availableVariants: product.variants }
    })
    const coupon = coupons.find((item) => item.code === state.couponCode) || null
    const totals = calculateTotals(lines, coupon)

    function applyCoupon(code) {
      const result = validateCouponCode(code, totals.subtotal)
      if (result.ok) dispatch({ type: 'APPLY_COUPON', payload: { code: result.coupon.code } })
      return { ok: result.ok, message: result.message }
    }

    return {
      lines,
      totals,
      itemCount: totals.itemCount,
      coupon,
      couponNotice: state.couponNotice,
      addItem: (productId, size, colour) => dispatch({ type: 'ADD_ITEM', payload: { productId, size, colour } }),
      setQty: (lineId, qty) => dispatch({ type: 'SET_QTY', payload: { lineId, qty } }),
      removeItem: (lineId) => dispatch({ type: 'REMOVE_ITEM', payload: { lineId } }),
      changeVariant: (lineId, size, colour) => dispatch({ type: 'CHANGE_VARIANT', payload: { lineId, size, colour } }),
      applyCoupon,
      removeCoupon: () => dispatch({ type: 'REMOVE_COUPON' }),
      dismissNotice: () => dispatch({ type: 'DISMISS_NOTICE' }),
      clearBag: () => dispatch({ type: 'CLEAR_BAG' }),
    }
  }, [state])

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}

export function useBag() {
  const context = useContext(BagContext)
  if (!context) throw new Error('useBag must be used inside BagProvider.')
  return context
}
