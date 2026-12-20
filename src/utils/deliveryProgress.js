export function getDeliveryProgress(subtotal) {
  return Math.min(100, Math.max(0, (subtotal / 1000) * 100))
}
