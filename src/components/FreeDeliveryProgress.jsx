import { formatMoney } from '../utils/formatMoney.js'
import { getDeliveryProgress } from '../utils/deliveryProgress.js'

function FreeDeliveryProgress({ totals }) {
  if (totals.freeDeliveryGap === 0) return <p className="free-delivery unlocked">You’ve unlocked free delivery</p>

  const progress = getDeliveryProgress(totals.subtotal)
  return (
    <div className="free-delivery">
      <p>Add {formatMoney(totals.freeDeliveryGap)} more for free delivery</p>
      <div className="delivery-progress" role="progressbar" aria-label="Progress towards free delivery" aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress}><span style={{ width: `${progress}%` }} /></div>
    </div>
  )
}

export default FreeDeliveryProgress
