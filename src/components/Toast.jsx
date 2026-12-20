import { Link } from 'react-router-dom'

function Toast({ visible, onDismiss }) {
  if (!visible) return null

  return <aside className="toast" role="status"><span>Added to bag</span><Link to="/bag" onClick={onDismiss}>View bag</Link><button type="button" aria-label="Dismiss notification" onClick={onDismiss}>×</button></aside>
}

export default Toast
