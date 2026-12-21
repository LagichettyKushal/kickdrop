import { useState } from 'react'
import { formatMoney } from '../utils/formatMoney.js'
import QuantityStepper from './QuantityStepper'
import { formatSize } from '../utils/formatSize.js'

function BagLine({ line, onSetQty, onChangeVariant, onRemove, removeButtonRef }) {
  const [imageSource, setImageSource] = useState(line.image)

  function usePlaceholder(event) {
    if (event.currentTarget.dataset.fallback) return
    event.currentTarget.dataset.fallback = 'true'
    setImageSource('/placeholder-shoe.svg')
  }

  return (
    <article className="bag-line">
      <div className="bag-line-image"><img className={line.imageFix ? 'image-fix' : undefined} src={imageSource} alt={line.alt} onError={usePlaceholder} /></div>
      <div className="bag-line-details">
        <p className="bag-line-brand">{line.brand}</p>
        <h2>{line.name}</h2>
        <p className="bag-line-variant">{formatSize(line, line.size)} / {line.colour}</p>
        <p className="bag-line-price"><strong>{formatMoney(line.price)}</strong> <s>{formatMoney(line.mrp)}</s></p>
        <div className="bag-line-actions"><QuantityStepper line={line} onSetQty={onSetQty} /><button className="bag-text-button tap-target" type="button" onClick={(event) => onChangeVariant(line, event)}>Change variant</button><button className="bag-text-button remove-button tap-target" type="button" onClick={() => onRemove(line)} ref={removeButtonRef}>Remove</button></div>
      </div>
      <p className="bag-line-total" aria-label={`Line total ${formatMoney(line.price * line.qty)}`}>{formatMoney(line.price * line.qty)}</p>
    </article>
  )
}

export default BagLine
