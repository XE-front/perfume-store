import { Link } from 'react-router-dom'
import { usePageTitle } from '../utils/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="page center">
      <p className="eyebrow">Error 404</p>
      <h1 className="page-title">This scent has faded</h1>
      <p className="muted">The page you were looking for is not here.</p>
      <div className="actions centered">
        <Link to="/" className="button">Go home</Link>
        <Link to="/shop" className="button secondary">View the collection</Link>
      </div>
    </section>
  )
}
