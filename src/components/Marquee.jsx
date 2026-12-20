function Marquee() {
  const message = 'FREE DELIVERY ABOVE ₹999  •  NEW DROP LIVE  •  MADE TO MOVE  •  KICKDROP EXCLUSIVES  •  '

  return (
    <section className="marquee" aria-label="Store announcements">
      <div className="marquee-track" tabIndex="0">
        <span aria-hidden="true">{message}</span>
        <span aria-hidden="true">{message}</span>
      </div>
    </section>
  )
}

export default Marquee
