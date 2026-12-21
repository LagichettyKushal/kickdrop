import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { formatMoney } from '../utils/formatMoney.js'
import { formatSize } from '../utils/formatSize.js'

function VariantDialog({ product, onClose, onAdd, isAtMaximum = () => false, initialSize = '', initialColour = product.variants.colours[0], submitLabel = 'Add to bag' }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const sizeGroupRef = useRef(null)
  const [size, setSize] = useState(initialSize)
  const [colour, setColour] = useState(initialColour)
  const [imageSource, setImageSource] = useState(product.image)
  const [error, setError] = useState('')

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const focusable = dialogRef.current?.querySelectorAll('button, input, a, select, textarea, [tabindex]:not([tabindex="-1"])')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', handleKeyDown) }
  }, [onClose])

  function handleSubmit() {
    if (!size) {
      setError('Pick a size to continue.')
      sizeGroupRef.current?.focus()
      return
    }
    if (isAtMaximum(product, size, colour)) {
      setError('You already have the maximum of 10 of this item.')
      return
    }
    onAdd(product, size, colour)
  }

  function usePlaceholder(event) {
    if (event.currentTarget.dataset.fallback) return
    event.currentTarget.dataset.fallback = 'true'
    setImageSource('/placeholder-shoe.svg')
  }

  return createPortal(
    <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="variant-dialog" role="dialog" aria-modal="true" aria-labelledby="variant-dialog-title" ref={dialogRef}>
        <button className="dialog-close tap-target" type="button" aria-label="Close variant picker" onClick={onClose} ref={closeButtonRef}>×</button>
        <div className="dialog-product"><img className={product.imageFix ? 'image-fix' : undefined} src={imageSource} alt={product.alt} onError={usePlaceholder} /><div><p>{product.brand}</p><h2 id="variant-dialog-title">{product.name}</h2><strong>{formatMoney(product.price)}</strong></div></div>
        <fieldset className="variant-fieldset" ref={sizeGroupRef} tabIndex="-1" aria-describedby={error ? 'size-error' : undefined}>
          <legend>Choose {product.category === 'Accessories' ? 'size' : 'UK size'}</legend>
          <div className="radio-chips">{product.variants.sizes.map((option) => <label className="radio-chip" key={option}><input type="radio" name="size" value={option} aria-label={formatSize(product, option)} checked={size === option} onChange={() => { setSize(option); setError('') }} /><span>{option}</span></label>)}</div>
        </fieldset>
        <fieldset className="variant-fieldset"><legend>Colour</legend><div className="radio-chips">{product.variants.colours.map((option) => <label className="radio-chip" key={option}><input type="radio" name="colour" value={option} checked={colour === option} onChange={() => setColour(option)} /><span>{option}</span></label>)}</div></fieldset>
        <p id="size-error" className="variant-error" aria-live="assertive">{error}</p>
        <button className="button button-primary dialog-submit" type="button" onClick={handleSubmit}>{submitLabel}</button>
      </section>
    </div>
    , document.body,
  )
}

export default VariantDialog
