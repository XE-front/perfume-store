import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Bottle from '../components/Bottle'
import { useCart } from '../context/cart'
import { getProduct } from '../data/products'
import { formatPrice } from '../utils/format'
import { usePageTitle } from '../utils/usePageTitle'

export default function Checkout() {
  usePageTitle('Checkout')
  const { items, total, clear } = useCart()
  const [placed, setPlaced] = useState(false)

  if (placed) {
    return (
      <section className="page center" role="status">
        <h1 className="page-title">Thank you</h1>
        <p className="muted">This is a demo, so no order was placed and nothing was sent.</p>
        <Link to="/shop" className="button">Keep browsing</Link>
      </section>
    )
  }
  if (items.length === 0) return <Navigate to="/cart" replace />

  // Nothing is read from the form or sent anywhere; the browser only checks that it is filled in.
  const handleSubmit = (e) => {
    e.preventDefault()
    clear()
    setPlaced(true)
    window.scrollTo(0, 0)
  }

  return (
    <section className="page">
      <header className="page-head">
        <h1 className="page-title">Checkout</h1>
        <p className="muted">Demo only. Use made-up details; no payment is taken.</p>
      </header>

      <div className="split">
        <form className="checkout" onSubmit={handleSubmit}>
          <fieldset>
            <legend>Contact</legend>
            <label>Full name<input name="name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <label className="wide">Mobile number<input name="phone" type="tel" autoComplete="tel" required /></label>
          </fieldset>
          <fieldset>
            <legend>Delivery address</legend>
            <label className="wide">Street and barangay<input name="address" autoComplete="street-address" required /></label>
            <label>City or municipality<input name="city" autoComplete="address-level2" required /></label>
            <label>Province<input name="province" autoComplete="address-level1" required /></label>
            <label>Postal code<input name="postal" autoComplete="postal-code" inputMode="numeric" required /></label>
          </fieldset>
          <button type="submit" className="button full">Place demo order</button>
          <Link to="/cart" className="line-link">Back to cart</Link>
        </form>

        <aside className="summary">
          <h2>Your order</h2>
          <ul>
            {items.map(({ id, size, qty }) => {
              const product = getProduct(id)
              return (
                <li key={`${id}-${size}`}>
                  <div className="thumb"><Bottle product={product} /></div>
                  <span>{product.name}<small>{size} ml × {qty}</small></span>
                  <span>{formatPrice(product.prices[size] * qty)}</span>
                </li>
              )
            })}
          </ul>
          <p className="total"><span>Total</span> <strong>{formatPrice(total)}</strong></p>
        </aside>
      </div>
    </section>
  )
}
