import { formatMoney } from '../utils/formatMoney.js'

function PayButton({ payable, method, valid, hasAddress, status, missing, onPay }) {
  const cod = method === 'cod'
  return <div className="pay-area"><button className="button button-primary pay-button" type="button" disabled={status === 'processing' || !valid || !hasAddress} onClick={onPay}>{status === 'processing' ? <><span className="spinner" aria-hidden="true" /> Processing…</> : `${cod ? 'Place order' : 'Pay'} ${formatMoney(payable)}`}</button>{status === 'processing' && <p className="processing-message" role="status">Processing your payment, please don’t close this page.</p>}{status !== 'processing' && missing && <p className="pay-missing" id="pay-missing">{missing}</p>}</div>
}

export default PayButton
