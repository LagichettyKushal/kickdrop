export function getEstimatedDelivery(placedAtIso, paymentLabel) {
  const placed = new Date(placedAtIso)
  if (Number.isNaN(placed.getTime()) || typeof paymentLabel !== 'string') return null
  const from = new Date(placed)
  const to = new Date(placed)
  from.setDate(from.getDate() + 3)
  to.setDate(to.getDate() + 5)
  return { from, to }
}

export function formatDeliveryRange(estimate) {
  if (!estimate) return ''
  const format = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' })
  const from = format.format(estimate.from).replace(/,\s(\d{4})$/, ' $1')
  const to = format.format(estimate.to).replace(/,\s(\d{4})$/, ' $1')
  const toWithoutYear = to.replace(/\s+\d{4}$/, '')
  return `${from} – ${toWithoutYear} ${estimate.to.getFullYear()}`
}
