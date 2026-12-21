function SuccessAnimation() {
  return <div className="success-art" aria-hidden="true"><div className="success-glow" /><div className="success-orbit"><i /><i /><i /></div><svg className="success-check" viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="2" opacity=".25" /><path d="m35 62 17 17 34-38" stroke="var(--color-accent)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg><span className="order-stamp">ORDER<br />PLACED</span></div>
}

export default SuccessAnimation
