import { getDiscountPercent } from './getDiscountPercent.js'

export const priceFilters = {
  any: () => true,
  under1000: (price) => price < 1000,
  from1000to3000: (price) => price >= 1000 && price <= 3000,
  from3000to6000: (price) => price > 3000 && price <= 6000,
  above6000: (price) => price > 6000,
}

export function filterProducts(products, { category = 'All', priceFilter = 'any', sort = 'featured' } = {}) {
  const matchesPrice = priceFilters[priceFilter] || priceFilters.any
  const filteredProducts = products.filter((product) => (
    (category === 'All' || product.category === category) && matchesPrice(product.price)
  ))

  return [...filteredProducts].sort((first, second) => {
    if (sort === 'price-low') return first.price - second.price
    if (sort === 'price-high') return second.price - first.price
    if (sort === 'discount') return getDiscountPercent(second.price, second.mrp) - getDiscountPercent(first.price, first.mrp)
    return first.tag - second.tag
  })
}
