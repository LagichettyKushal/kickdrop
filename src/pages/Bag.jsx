import { Link } from 'react-router-dom'
import { useRef, useState } from 'react'
import BagLine from '../components/BagLine'
import EmptyBag from '../components/EmptyBag'
import PriceSummary from '../components/PriceSummary'
import VariantDialog from '../components/VariantDialog'
import { useBag } from '../state/BagContext'
import { getLineId } from '../state/bagReducer.js'
import { formatMoney } from '../utils/formatMoney.js'
import { formatSize } from '../utils/formatSize.js'
import '../styles/bag.css'

function Bag() {
  const { lines, totals, coupon, couponNotice, setQty, removeItem, changeVariant, removeCoupon, dismissNotice } = useBag()
  const [variantLine, setVariantLine] = useState(null)
  const [notice, setNotice] = useState('')
  const openerRef = useRef(null)
  const lineHeadingRef = useRef(null)
  const emptyHeadingRef = useRef(null)
  const removeRefs = useRef({})

  function closeDialog() { setVariantLine(null); window.setTimeout(() => openerRef.current?.focus(), 0) }
  function openVariantDialog(line, event) { openerRef.current = event.currentTarget; setVariantLine(line) }

  function handleVariantChange(product, size, colour) {
    const targetId = getLineId(product.productId, size, colour)
    const willMerge = targetId !== product.lineId && lines.some((line) => line.lineId === targetId)
    changeVariant(product.lineId, size, colour)
    closeDialog()
    if (willMerge) setNotice(`Merged with your existing ${formatSize(product, size)} ${colour} line.`)
    else setNotice(`Updated ${product.name} to ${formatSize(product, size)}, ${colour}.`)
  }

  function handleRemove(line) {
    const lineIndex = lines.findIndex((item) => item.lineId === line.lineId)
    const nextLine = lines[lineIndex + 1] || lines[lineIndex - 1]
    removeItem(line.lineId)
    setNotice(`Removed ${line.name} from your bag.`)
    window.setTimeout(() => (nextLine ? removeRefs.current[nextLine.lineId]?.focus() : emptyHeadingRef.current?.focus()), 0)
  }

  if (!lines.length) return <EmptyBag couponNotice={couponNotice} onDismissNotice={dismissNotice} headingRef={emptyHeadingRef} />

  return (
    <section className="bag-page">
      <header className="bag-heading" ref={lineHeadingRef} tabIndex="-1"><p className="eyebrow">02 / YOUR PICKS</p><h1>Your bag</h1><p>{totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}</p></header>
      <div className="bag-layout"><div className="bag-lines">{lines.map((line) => <BagLine key={line.lineId} line={line} onSetQty={setQty} onChangeVariant={openVariantDialog} onRemove={handleRemove} removeButtonRef={(element) => { removeRefs.current[line.lineId] = element }} />)}</div><PriceSummary totals={totals} coupon={coupon} couponNotice={couponNotice} onRemoveCoupon={removeCoupon} onDismissNotice={dismissNotice} /></div>
      <div className="bag-mobile-checkout"><strong>{formatMoney(totals.payable)}</strong><Link className="button button-primary" to="/checkout">Checkout</Link></div>
      <Link className="continue-shopping" to="/">← Continue shopping</Link>
      <div className="sr-only" aria-live="polite">{notice}</div>
      {variantLine && <VariantDialog product={variantLine} initialSize={variantLine.size} initialColour={variantLine.colour} submitLabel="Update variant" onClose={closeDialog} onAdd={handleVariantChange} />}
    </section>
  )
}

export default Bag
