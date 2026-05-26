import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)

  const shipping = cartTotal >= 100 ? 0 : 9.99
  const total = cartTotal + shipping

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    clearCart()
  }

  if (items.length === 0 && !submitted) {
    return (
      <div className="container page empty-state">
        <h1>Nothing to checkout</h1>
        <Link to="/products" className="btn btn--primary">Go to Shop</Link>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="container page empty-state success-state">
        <div className="success-icon">✓</div>
        <h1>Order Placed!</h1>
        <p>Thank you for your purchase. You will receive a confirmation email shortly.</p>
        <button type="button" className="btn btn--primary" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    )
  }

  return (
    <div className="container page">
      <h1>Checkout</h1>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <section>
            <h2>Contact</h2>
            <div className="form-row">
              <input type="email" placeholder="Email" required />
            </div>
          </section>
          <section>
            <h2>Shipping Address</h2>
            <div className="form-grid">
              <input type="text" placeholder="First name" required />
              <input type="text" placeholder="Last name" required />
              <input type="text" placeholder="Address" className="full" required />
              <input type="text" placeholder="City" required />
              <input type="text" placeholder="ZIP code" required />
            </div>
          </section>
          <section>
            <h2>Payment</h2>
            <div className="form-row">
              <input type="text" placeholder="Card number" required />
            </div>
            <div className="form-grid">
              <input type="text" placeholder="MM / YY" required />
              <input type="text" placeholder="CVC" required />
            </div>
          </section>
          <button type="submit" className="btn btn--primary btn--lg">
            Place Order — ${total.toFixed(2)}
          </button>
        </form>

        <aside className="cart-summary">
          <h2>Your Order</h2>
          {items.map((item) => (
            <div key={item.id} className="checkout-item">
              <img src={item.image} alt="" />
              <div>
                <p>{item.name}</p>
                <span>×{item.quantity}</span>
              </div>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="summary-row summary-row--total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </div>
  )
}
