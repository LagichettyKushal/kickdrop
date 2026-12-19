import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

function Header({ bagCount }) {
  const previousCount = useRef(bagCount)
  const [isBumping, setIsBumping] = useState(false)

  useEffect(() => {
    if (bagCount > previousCount.current) setIsBumping(true)
    previousCount.current = bagCount
  }, [bagCount])

  return (
    <header className="site-header">
      <Link className="site-logo" to="/" aria-label="KICKDROP home">
        KICKDROP
      </Link>
      <Link className="bag-link tap-target" to="/bag" aria-label={`Bag, ${bagCount} items`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 8h16l-1 12H5L4 8Z" />
          <path d="M8 9V6a4 4 0 0 1 8 0v3" />
        </svg>
        <span className={`bag-count ${isBumping ? 'is-bumping' : ''}`} aria-live="polite" aria-atomic="true" onAnimationEnd={() => setIsBumping(false)}>{bagCount}</span>
      </Link>
    </header>
  )
}

export default Header
