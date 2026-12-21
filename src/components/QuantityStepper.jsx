import { formatSize } from '../utils/formatSize.js'

function QuantityStepper({ line, onSetQty }) {
  const label = `${line.name}, ${formatSize(line, line.size)}, ${line.colour}`

  return (
    <div className="quantity-stepper">
      <button className="tap-target" type="button" disabled={line.qty === 1} aria-label={`Decrease quantity of ${label}`} onClick={() => onSetQty(line.lineId, line.qty - 1)}>−</button>
      <output aria-live="polite" aria-label={`Quantity of ${label}`}>{line.qty}</output>
      <button className="tap-target" type="button" disabled={line.qty === 10} aria-label={`Increase quantity of ${label}`} onClick={() => onSetQty(line.lineId, line.qty + 1)}>+</button>
      {line.qty === 10 && <span className="quantity-hint">Max 10 per item</span>}
    </div>
  )
}

export default QuantityStepper
