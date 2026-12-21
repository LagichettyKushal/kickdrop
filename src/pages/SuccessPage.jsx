import { useEffect, useRef } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import OrderDetails from '../components/OrderDetails'
import OrderItems from '../components/OrderItems'
import SuccessAnimation from '../components/SuccessAnimation'
import { useBag } from '../state/BagContext'
import { getEstimatedDelivery } from '../utils/deliveryEstimate.js'
import { formatMoney } from '../utils/formatMoney.js'
import '../styles/success.css'

function readOrder() {
  try {
    const order = JSON.parse(localStorage.getItem('kickdrop:v1:lastOrder'))
    if (!order || typeof order !== 'object' || !/^KD-[A-Z0-9]{8}$/.test(order.orderId) || !order.placedAt || !Array.isArray(order.items) || !order.totals || typeof order.totals.payable !== 'number' || typeof order.paymentLabel !== 'string' || !order.addressSummary) return null
    return { ...order, deliveryEstimate: getEstimatedDelivery(order.placedAt, order.paymentLabel) }
  } catch { return null }
}

function SuccessPage() {
  const order = readOrder()
  const headingRef = useRef(null)
  const liveRef = useRef(null)
  const navigate = useNavigate()
  const { clearBag } = useBag()
  useEffect(() => { headingRef.current?.focus(); if (order) liveRef.current.textContent = `Order placed. Order ID ${order.orderId}, amount ${formatMoney(order.totals.payable)}.` }, [order])
  if (!order) return <Navigate to="/" replace />

  function continueShopping() { clearBag(); try { localStorage.removeItem('kickdrop:v1:lastOrder') } catch { /* storage unavailable is fine */ } navigate('/') }

  return <section className="success-page"><p className="eyebrow">05 / ORDER CONFIRMED</p><SuccessAnimation /><h1 ref={headingRef} tabIndex="-1">Order placed.</h1><p className="success-reassurance">A confirmation is on its way. Nothing was charged: this is a demo store.</p><OrderDetails order={order} /><OrderItems order={order} /><button className="button button-primary continue-button" type="button" onClick={continueShopping}>Continue shopping</button><div className="sr-only" aria-live="polite" ref={liveRef} /></section>
}

export default SuccessPage
