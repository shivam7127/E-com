import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

const featured = products.slice(0, 4)

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="hero__eyebrow">New Collection 2026</p>
            <h1 className="hero__title">
              Discover products
              <em> worth loving</em>
            </h1>
            <p className="hero__text">
              Curated essentials across electronics, fashion, home, and sports.
              Free shipping on orders over $100.
            </p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn--primary">
                Shop Now
              </Link>
              <Link to="/products?category=Electronics" className="btn btn--outline">
                Electronics
              </Link>
            </div>
          </div>
          <div className="hero__visual">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop"
              alt="Modern retail store"
              className="hero__image"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__header">
            <h2>Featured Products</h2>
            <Link to="/products" className="link-arrow">
              View all →
            </Link>
          </div>
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="perks">
        <div className="container perks__grid">
          <div className="perk">
            <span className="perk__icon">🚚</span>
            <h3>Free Shipping</h3>
            <p>On orders over $100</p>
          </div>
          <div className="perk">
            <span className="perk__icon">↩️</span>
            <h3>Easy Returns</h3>
            <p>30-day hassle-free returns</p>
          </div>
          <div className="perk">
            <span className="perk__icon">🔒</span>
            <h3>Secure Checkout</h3>
            <p>Encrypted payment processing</p>
          </div>
          <div className="perk">
            <span className="perk__icon">💬</span>
            <h3>24/7 Support</h3>
            <p>We are here to help anytime</p>
          </div>
        </div>
      </section>
    </>
  )
}
