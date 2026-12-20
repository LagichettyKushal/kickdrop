import ProductCard from './ProductCard'
import ProductSkeleton from './ProductSkeleton'

function ProductGrid({ products, loading, onAdd, onClearFilters }) {
  if (loading) {
    return <div id="product-grid" className="product-grid" aria-busy="true" aria-label="Loading products">{Array.from({ length: 8 }, (_, index) => <ProductSkeleton key={index} />)}</div>
  }

  if (!products.length) {
    return <section id="product-grid" className="empty-products" aria-live="polite"><h2>No kicks match those filters.</h2><p>Try loosening the price or category.</p><button className="button button-outline" type="button" onClick={onClearFilters}>Clear filters</button></section>
  }

  return <div id="product-grid" className="product-grid" aria-busy="false">{products.map((product) => <ProductCard product={product} onAdd={onAdd} key={product.id} />)}</div>
}

export default ProductGrid
