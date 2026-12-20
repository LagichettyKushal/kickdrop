import assert from 'node:assert/strict'
import test from 'node:test'
import { products } from '../data/products.js'
import { filterProducts } from './filterProducts.js'

test('featured sort keeps the product tag order', () => {
  assert.deepEqual(filterProducts(products, { sort: 'featured' }).map((product) => product.tag), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])
})

test('price low-to-high sort orders products ascending', () => {
  const result = filterProducts(products, { sort: 'price-low' })
  assert.equal(result[0].name, 'Crew Socks 3-Pack')
  assert.equal(result.at(-1).name, 'GRAIL 01 Limited')
})

test('price high-to-low sort orders products descending', () => {
  const result = filterProducts(products, { sort: 'price-high' })
  assert.equal(result[0].name, 'GRAIL 01 Limited')
  assert.equal(result.at(-1).name, 'Crew Socks 3-Pack')
})

test('biggest-discount sort puts the largest percentage first', () => {
  assert.equal(filterProducts(products, { sort: 'discount' })[0].name, 'Flip Pop Sandal')
})

test('each category filter returns only its requested category', () => {
  for (const category of ['Running', 'Sneakers', 'Boots', 'Slides', 'Accessories', 'Limited']) {
    const result = filterProducts(products, { category })
    assert.ok(result.length > 0)
    assert.ok(result.every((product) => product.category === category))
  }
})

test('each price bucket returns its matching products', () => {
  assert.deepEqual(filterProducts(products, { priceFilter: 'under1000' }).map((product) => product.name), ['Cloudstep Slide', 'Flip Pop Sandal', 'Crew Socks 3-Pack'])
  assert.ok(filterProducts(products, { priceFilter: 'from1000to3000' }).every((product) => product.price >= 1000 && product.price <= 3000))
  assert.ok(filterProducts(products, { priceFilter: 'from3000to6000' }).every((product) => product.price > 3000 && product.price <= 6000))
  assert.deepEqual(filterProducts(products, { priceFilter: 'above6000' }).map((product) => product.name), ['Pulse Max', 'GRAIL 01 Limited'])
})

test('combined filters narrow the result before sorting', () => {
  assert.deepEqual(filterProducts(products, { category: 'Sneakers', priceFilter: 'from1000to3000', sort: 'price-high' }).map((product) => product.name), ['Retro Trainer 86', 'Alley Low', 'Court Classic', 'Skate Vulc', 'Everyday Canvas'])
})

test('filters can produce an empty result', () => {
  assert.deepEqual(filterProducts(products, { category: 'Accessories', priceFilter: 'above6000' }), [])
})
