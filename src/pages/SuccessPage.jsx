import { Navigate } from 'react-router-dom'

function SuccessPage() {
  let order = null
  try { order = JSON.parse(localStorage.getItem('kickdrop:v1:lastOrder')) } catch { order = null }
  if (!order) return <Navigate to="/" replace />
  return <section className="page-placeholder"><p className="eyebrow">05 / LOCKED IN</p><h1>Order placed</h1><p>{order.orderId}</p></section>
}

export default SuccessPage
