export function formatSize(product, size) {
  const value = String(size ?? '')
  if (product?.category === 'Accessories') return value.replace(/^UK\s+/, '')
  return value.startsWith('UK ') ? value : `UK ${value}`
}
