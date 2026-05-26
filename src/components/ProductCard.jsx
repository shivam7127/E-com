import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card__image-wrap">
        <img src={product.image} alt={product.name} className="product-card__image" loading="lazy" />
      </Link>
      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-card__title">{product.name}</h3>
        </Link>
        <div className="product-card__meta">
          <span className="product-card__rating">★ {product.rating}</span>
          <span className="product-card__price">${product.price.toFixed(2)}</span>
        </div>
        <button
          type="button"
          className="btn btn--primary btn--sm product-card__btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}
