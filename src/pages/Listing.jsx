import { useEffect, useMemo, useRef, useState } from 'react'
import FilterBar from '../components/FilterBar'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import ProductGrid from '../components/ProductGrid'
import Toast from '../components/Toast'
import VariantDialog from '../components/VariantDialog'
import { products } from '../data/products.js'
import { useBag } from '../state/BagContext'
import { getLineId } from '../state/bagReducer.js'
import { filterProducts } from '../utils/filterProducts.js'
import { formatSize } from '../utils/formatSize.js'
import '../styles/listing.css'

const defaultFilters = { category: 'All', priceFilter: 'any', sort: 'featured' }

function Listing() {
  const { lines, addItem } = useBag()
  const [filters, setFilters] = useState(defaultFilters)
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [toastVisible, setToastVisible] = useState(false)
  const openerRef = useRef(null)
  const announceRef = useRef(null)
  const filteredProducts = useMemo(() => filterProducts(products, filters), [filters])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 600)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!toastVisible) return undefined
    const timer = window.setTimeout(() => setToastVisible(false), 4000)
    return () => window.clearTimeout(timer)
  }, [toastVisible])

  function changeFilter(key, value) { setFilters((current) => ({ ...current, [key]: value })) }
  function resetFilters() { setFilters(defaultFilters) }
  function openDialog(product, event) { openerRef.current = event?.currentTarget || document.activeElement; setSelectedProduct(product) }
  function closeDialog() { setSelectedProduct(null); window.setTimeout(() => openerRef.current?.focus(), 0) }
  function isAtMaximum(product, size, colour) { return lines.find((line) => line.lineId === getLineId(product.id, size, colour))?.qty >= 10 }

  function addSelectedProduct(product, size, colour) {
    addItem(product.id, size, colour)
    closeDialog()
    announceRef.current.textContent = `Added ${product.name}, ${formatSize(product, size)}, ${colour} to your bag.`
    setToastVisible(true)
  }

  return (
    <div className="listing-page">
      <div className="film-grain" aria-hidden="true" />
      <Marquee />
      <Hero />
      <section className="listing-section" aria-labelledby="catalogue-title">
        <div className="section-heading"><p className="eyebrow">THE FULL ROTATION</p><h2 id="catalogue-title">CHOOSE YOUR <span>PACE</span></h2></div>
        <FilterBar filters={filters} resultCount={filteredProducts.length} onFilterChange={changeFilter} onReset={resetFilters} />
        <ProductGrid products={filteredProducts} loading={loading} onAdd={(product) => openDialog(product)} onClearFilters={resetFilters} />
      </section>
      <div className="sr-only" aria-live="polite" ref={announceRef} />
      <Toast visible={toastVisible} onDismiss={() => setToastVisible(false)} />
      {selectedProduct && <VariantDialog product={selectedProduct} onClose={closeDialog} onAdd={addSelectedProduct} isAtMaximum={isAtMaximum} />}
    </div>
  )
}

export default Listing
