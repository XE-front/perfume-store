import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/cart'

export default function Header() {
  const { count } = useCart()
  return (
    <header className="header">
      <Link to="/" className="logo">Aurel &amp; Moss</Link>
      <nav aria-label="Main">
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/quiz">Scent Finder</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/cart">Cart ({count})</NavLink>
      </nav>
    </header>
  )
}
