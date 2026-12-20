const categories = ['All', 'Running', 'Sneakers', 'Boots', 'Slides', 'Accessories', 'Limited']
const prices = [
  ['any', 'Any'],
  ['under1000', 'Under ₹1,000'],
  ['from1000to3000', '₹1,000–₹3,000'],
  ['from3000to6000', '₹3,000–₹6,000'],
  ['above6000', 'Above ₹6,000'],
]

function FilterBar({ filters, resultCount, onFilterChange, onReset }) {
  const isFiltered = filters.category !== 'All' || filters.priceFilter !== 'any' || filters.sort !== 'featured'

  return (
    <section className="filter-bar" aria-label="Product filters">
      <div className="filter-bar-topline">
        <p aria-live="polite" aria-atomic="true">Showing {resultCount} of 15 products</p>
        {isFiltered && <button className="text-button tap-target" type="button" onClick={onReset}>Reset all</button>}
      </div>
      <div className="filter-group">
        <span className="filter-label">Category</span>
        <div className="filter-chips" aria-label="Filter by category">
          {categories.map((category) => <button className={`filter-chip ${filters.category === category ? 'is-active' : ''}`} type="button" key={category} onClick={() => onFilterChange('category', category)}>{category}</button>)}
        </div>
      </div>
      <div className="filter-controls">
        <label className="select-label">Price
          <select value={filters.priceFilter} onChange={(event) => onFilterChange('priceFilter', event.target.value)}>
            {prices.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
          </select>
        </label>
        <label className="select-label">Sort by
          <select value={filters.sort} onChange={(event) => onFilterChange('sort', event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="discount">Biggest discount</option>
          </select>
        </label>
      </div>
    </section>
  )
}

export default FilterBar
