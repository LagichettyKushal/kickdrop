import { products } from '../data/products.js'

function Hero() {
  const featuredProduct = products[0]

  return (
    <section className="drop-hero" aria-labelledby="drop-heading">
      <div className="hero-copy">
        <p className="hero-kicker">VOL. 07 / 2026</p>
        <h1 id="drop-heading">KICK <span>THE</span> DROP</h1>
        <p className="hero-summary">New silhouettes for the miles, corners and late nights that count.</p>
        <a className="button button-primary" href="#product-grid">Shop the drop <span aria-hidden="true">↓</span></a>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-glow" />
        <div className="orbit-ring"><i /><i /><i /><i /></div>
        <img src={featuredProduct.image} alt="" />
        <span className="drop-sticker">DROP<br />07</span>
      </div>
    </section>
  )
}

export default Hero
