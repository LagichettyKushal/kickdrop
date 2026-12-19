export function getDiscountPercent(price, mrp) {
  if (mrp <= 0) return 0

  return Math.round((1 - price / mrp) * 100)
}
