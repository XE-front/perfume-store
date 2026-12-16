import { Link } from 'react-router-dom'
import Bottle from '../components/Bottle'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/cart'
import { MAX_QTY } from '../context/limits'
import { getProduct, products } from '../data/products'
import { formatPrice } from '../utils/format'
import { usePageTitle } from '../utils/usePageTitle'

export default function Cart() {
  usePageTitle('Cart')
  const { items, count, total, setQty, removeItem } = useCart()

  if (items.length === 0) {
    return (
      <section className="page">
        <header className="page-head center">
          <h1 className="page-title">Your cart is empty</h1>
          <p className="muted">Here are a few places to start.</p>
        </header>
        <div className="shop-grid">
          {products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <p className="center"><Link to="/shop" className="button">View the collection</Link></p>
      </section>
    )
  }

  return (
    <section className="page">
      <header className="page-head">
        <h1 className="page-title">Your cart</h1>
        <p className="muted">{count} {count === 1 ? 'item' : 'items'}</p>
      </header>

      <div className="split">
        <ul className="lines">
          {items.map(({ id, size, qty }) => {
            const product = getProduct(id)
            const name = `${product.name}, ${size} ml`
            return (
              <li key={`${id}-${size}`}>
                <Link to={`/shop/${id}`} className="thumb" tabIndex={-1} aria-hidden="true">
                  <Bottle product={product} />
                </Link>
                <div>
                  <h2><Link to={`/shop/${id}`}>{product.name}</Link></h2>
                  <p className="muted">{product.family} · {size} ml · {formatPrice(product.prices[size])}</p>
                  <div className="qty">
                    <button type="button" onClick={() => setQty(id, size, qty - 1)} disabled={qty <= 1} aria-label={`Decrease ${name}`}>−</button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => setQty(id, size, qty + 1)} disabled={qty >= MAX_QTY} aria-label={`Increase ${name}`}>+</button>
                  </div>
                </div>
                <div className="line-end">
                  <p>{formatPrice(product.prices[size] * qty)}</p>
                  <button type="button" className="text-button" onClick={() => removeItem(id, size)} aria-label={`Remove ${name}`}>
                    Remove
                  </button>
                </div>
              </li>
            )
          })}
        </ul>

        <aside className="summary">
          <h2>Summary</h2>
          <p className="total"><span>Subtotal</span> <strong>{formatPrice(total)}</strong></p>
          <Link to="/checkout" className="button full">Checkout</Link>
          <Link to="/shop" className="line-link">Continue shopping</Link>
        </aside>
      </div>
    </section>
  )
}
