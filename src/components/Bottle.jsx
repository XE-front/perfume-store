export default function Bottle({ product, eager = false }) {
  return (
    <img
      className="bottle"
      src={`/images/${product.id}.jpg`}
      alt={`${product.name} perfume bottle`}
      width="800"
      height="1000"
      loading={eager ? 'eager' : 'lazy'}
    />
  )
}
