import { Link } from 'react-router-dom'

function EmptyBag({ couponNotice, onDismissNotice, headingRef }) {
  return (
    <section className="empty-bag">
      {couponNotice && <div className="coupon-notice" role="status"><span>{couponNotice}</span><button className="tap-target" type="button" onClick={onDismissNotice}>Dismiss</button></div>}
      <div className="empty-orbit" aria-hidden="true"><span>+</span><span>+</span><span>+</span></div>
      <p className="eyebrow">NOTHING TO CARRY</p>
      <h1 ref={headingRef} tabIndex="-1">Your bag is lighter than a sock.</h1>
      <p>Pick a pair with a little more weight to it.</p>
      <Link className="button button-primary" to="/">Browse the drop</Link>
    </section>
  )
}

export default EmptyBag
