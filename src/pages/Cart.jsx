import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart()

  if (items.length === 0) {
    return (
      <div className="container page empty-state">
        <h1>Your cart is empty</h1>
        <p>Looks like you have not added anything yet.</p>
        <Link to="/products" className="btn btn--primary">
          Start Shopping
        </Link>
      </div>
    )
  }

  const shipping = cartTotal >= 100 ? 0 : 9.99
  const total = cartTotal + shipping

  return (
    <div className="container page">
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item__image" />
              <div className="cart-item__info">
                <h3>{item.name}</h3>
                <p className="cart-item__category">{item.category}</p>
                <p className="cart-item__price">${item.price.toFixed(2)}</p>
              </div>
              <div className="quantity-control">
                <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <p className="cart-item__subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                type="button"
                className="cart-item__remove"
                onClick={() => removeFromCart(item.id)}
                aria-label="Remove item"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          {cartTotal < 100 && (
            <p className="shipping-note">
              Add ${(100 - cartTotal).toFixed(2)} more for free shipping
            </p>
          )}
          <div className="summary-row summary-row--total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn btn--primary btn--lg" style={{ width: '100%' }}>
            Proceed to Checkout
          </Link>
          <Link to="/products" className="link-muted">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  )
}
