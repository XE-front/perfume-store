import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Bottle from '../components/Bottle'
import ProductCard from '../components/ProductCard'
import NotFound from './NotFound'
import { useCart } from '../context/cart'
import { getProduct, getSizes, products } from '../data/products'
import { formatPrice } from '../utils/format'
import { usePageTitle } from '../utils/usePageTitle'

gsap.registerPlugin(useGSAP)

const layers = [
  { key: 'top', title: 'Top', when: 'What you smell first' },
  { key: 'heart', title: 'Heart', when: 'After a few minutes' },
  { key: 'base', title: 'Base', when: 'What stays on skin' },
]

export default function Product() {
  const { id } = useParams()
  const product = getProduct(id)
  // The key resets the selected size and message when moving between products.
  return product ? <ProductDetails key={id} product={product} /> : <NotFound />
}

function ProductDetails({ product }) {
  usePageTitle(product.name)
  const { addItem } = useCart()
  const sizes = getSizes(product)
  const [size, setSize] = useState(sizes.includes(50) ? 50 : sizes[0])
  const [added, setAdded] = useState(false)
  const root = useRef(null)
  // Same family first, then the rest of the collection.
  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (b.family === product.family) - (a.family === product.family))
    .slice(0, 4)

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.product-photo .bottle', { scale: 1.12, opacity: 0, duration: 1.2, ease: 'power3.out' })
      gsap.from('.product-info > *', { y: 20, opacity: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out' })
    })
  }, { scope: root })

  return (
    <div ref={root}>
      <section className="product">
        <div className="product-photo">
          <Bottle product={product} eager />
        </div>

        <div className="product-info">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/shop">Shop</Link> / <Link to={`/shop?family=${product.family}`}>{product.family}</Link>
          </nav>
          <h1>{product.name}</h1>
          <p className="tagline">{product.tagline}</p>
          <p className="muted">{product.description}</p>

          <fieldset className="sizes">
            <legend>Size</legend>
            {sizes.map((s) => (
              <label key={s}>
                <input type="radio" name="size" checked={size === s} onChange={() => { setSize(s); setAdded(false) }} />
                <span>
                  <strong>{s} ml</strong>
                  <small>{formatPrice(product.prices[s])}</small>
                </span>
              </label>
            ))}
          </fieldset>

          <button type="button" className="button add" onClick={() => { addItem(product.id, size); setAdded(true) }}>
            Add to cart · {formatPrice(product.prices[size])}
          </button>
          <p role="status" className="added">{added && <>Added to your cart. <Link to="/cart">View cart</Link></>}</p>

          <dl className="pyramid">
            {layers.map(({ key, title, when }) => (
              <div key={key}>
                <dt>{title}<small>{when}</small></dt>
                <dd>
                  {product.notes[key].map((n) => <Link key={n} to={`/shop?note=${encodeURIComponent(n)}`}>{n}</Link>)}
                </dd>
              </div>
            ))}
          </dl>

          <details className="more">
            <summary>How to wear it</summary>
            <p>Spray once on the wrists or neck from about a hand's length away, and let it dry without rubbing.</p>
          </details>
        </div>
      </section>

      <section className="related">
        <h2>You may also like</h2>
        <div className="shop-grid">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  )
}
