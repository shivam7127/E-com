import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { products } from '../data/products.js'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="container page empty-state">
        <h1>Product not found</h1>
        <Link to="/products" className="btn btn--primary">Back to Shop</Link>
      </div>
    )
  }

  const handleAdd = () => {
    addToCart(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="container page">
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Shop</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-detail">
        <div className="product-detail__gallery">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail__info">
          <span className="product-card__category">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="product-detail__rating">
            <span>★ {product.rating}</span>
            <span>({product.reviews} reviews)</span>
          </div>
          <p className="product-detail__price">${product.price.toFixed(2)}</p>
          <p className="product-detail__desc">{product.description}</p>

          <ul className="feature-list">
            {product.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <div className="quantity-row">
            <label htmlFor="qty">Quantity</label>
            <div className="quantity-control">
              <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
              <input
                id="qty"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
              />
              <button type="button" onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
          </div>

          <div className="product-detail__actions">
            <button type="button" className="btn btn--primary btn--lg" onClick={handleAdd}>
              {added ? 'Added to Cart ✓' : 'Add to Cart'}
            </button>
            <Link to="/cart" className="btn btn--outline btn--lg">
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
