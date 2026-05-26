import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Header() {
  const { cartCount } = useCart()

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo">
          Shop<span>Verse</span>
        </Link>

        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav__link active' : 'nav__link')}>
            Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => (isActive ? 'nav__link active' : 'nav__link')}>
            Shop
          </NavLink>
        </nav>

        <Link to="/cart" className="cart-btn" aria-label={`Cart with ${cartCount} items`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          {cartCount > 0 && <span className="cart-btn__badge">{cartCount}</span>}
        </Link>
      </div>
    </header>
  )
}
