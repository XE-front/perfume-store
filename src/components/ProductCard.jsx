import { Link } from 'react-router-dom'
import Bottle from './Bottle'
import { getFromPrice } from '../data/products'
import { formatPrice } from '../utils/format'

export default function ProductCard({ product }) {
  const { top, heart, base } = product.notes
  return (
    <Link to={`/shop/${product.id}`} className="card">
      <div className="card-art">
        <Bottle product={product} />
        <span className="card-notes">{[top[0], heart[0], base[0]].join(' · ')}</span>
      </div>
      <h3>{product.name}</h3>
      <p className="card-meta"><span>{product.family}</span><span>From {formatPrice(getFromPrice(product))}</span></p>
    </Link>
  )
}
