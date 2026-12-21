import { useState } from 'react'
import { formatMoney } from '../utils/formatMoney.js'
import { getDiscountPercent } from '../utils/getDiscountPercent.js'

function ProductCard({ product, onAdd }) {
  const [imageSource, setImageSource] = useState(product.image)
  const discountPercent = getDiscountPercent(product.price, product.mrp)

  function usePlaceholder(event) {
    if (event.currentTarget.dataset.fallback) return
    event.currentTarget.dataset.fallback = 'true'
    setImageSource('/placeholder-shoe.svg')
  }

  return (
    <article className="product-card">
      <div className="product-image-panel">
        <img className={product.imageFix ? 'image-fix' : undefined} src={imageSource} alt={product.alt} loading="lazy" onError={usePlaceholder} />
        <span className="product-tag">No. {String(product.tag).padStart(2, '0')}</span>
        <span className="discount-pill">-{discountPercent}%</span>
        <button className="card-add-button tap-target" type="button" onClick={() => onAdd(product)}>Add to bag</button>
      </div>
      <div className="product-details">
        <p>{product.brand}</p>
        <h2>{product.name}</h2>
        <div className="product-price"><strong>{formatMoney(product.price)}</strong><s>{formatMoney(product.mrp)}</s></div>
      </div>
    </article>
  )
}

export default ProductCard
