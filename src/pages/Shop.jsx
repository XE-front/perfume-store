import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import ProductCard from '../components/ProductCard'
import { families, getFromPrice, getNotes, getSizes, products } from '../data/products'
import { usePageTitle } from '../utils/usePageTitle'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

const allNotes = [...new Set(products.flatMap(getNotes))].sort()
const sorters = {
  featured: () => 0,
  'price-asc': (a, b) => getFromPrice(a) - getFromPrice(b),
  'price-desc': (a, b) => getFromPrice(b) - getFromPrice(a),
  name: (a, b) => a.name.localeCompare(b.name),
}

export default function Shop() {
  usePageTitle('Shop')
  // Filters live in the URL so they survive refresh, back button and sharing.
  const [params, setParams] = useSearchParams()
  const family = params.get('family') ?? ''
  const note = params.get('note') ?? ''
  const size = params.get('size') ?? ''
  const max = params.get('max') ?? ''
  const sort = Object.hasOwn(sorters, params.get('sort')) ? params.get('sort') : 'featured'
  const refined = [note, size, max].filter(Boolean).length
  const [open, setOpen] = useState(refined > 0)
  const root = useRef(null)

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const results = products
    .filter((p) => !family || p.family === family)
    .filter((p) => !note || getNotes(p).includes(note))
    .filter((p) => !size || getSizes(p).includes(Number(size)))
    .filter((p) => !max || getFromPrice(p) <= Number(max))
    .sort(sorters[sort])

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const title = SplitText.create('.shop-title', { type: 'chars', mask: 'chars' })
      gsap.from(title.chars, { yPercent: 110, duration: 1, stagger: 0.04, ease: 'power4.out' })
    })
  }, { scope: root })

  // Cards replay their entrance whenever the list changes.
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.shop-grid .card').forEach((card, i) => {
        const scrollTrigger = { trigger: card, start: 'top 92%', once: true }
        const delay = (i % 4) * 0.08
        gsap.from(card, { y: 24, opacity: 0, duration: 0.6, delay, ease: 'power3.out', scrollTrigger })

      })
    })
  }, { scope: root, dependencies: [results.map((p) => p.id).join()], revertOnUpdate: true })

  const select = (label, key, value, options) => (
    <label>
      {label}
      <select value={value} onChange={(e) => update(key, e.target.value)}>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  )

  return (
    <section className="shop" ref={root}>
      <header className="shop-head">
        <h1 className="shop-title">The Collection</h1>
        <p className="muted">{products.length} perfumes for ordinary days. Choose a family, or narrow by note, size and price.</p>
      </header>

      <div className="shop-bar">
        <div className="tabs" role="group" aria-label="Scent family">
          {['', ...families].map((f) => (
            <button key={f} type="button" aria-pressed={family === f} onClick={() => update('family', f)}>
              {f || 'All'}
            </button>
          ))}
        </div>
        <button type="button" className="line-button" aria-expanded={open} aria-controls="refine" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Refine'}{refined > 0 && ` (${refined})`}
        </button>
        {open && (
          <div className="refine" id="refine">
            {select('Note', 'note', note, [['', 'All'], ...allNotes.map((n) => [n, n])])}
            {select('Size', 'size', size, [['', 'All'], ['30', '30 ml'], ['50', '50 ml'], ['100', '100 ml']])}
            {select('Starting price', 'max', max, [['', 'Any'], ['2750', 'Up to ₱2,750'], ['3850', 'Up to ₱3,850'], ['4950', 'Up to ₱4,950']])}
            {select('Sort', 'sort', sort, [['featured', 'Featured'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['name', 'Name']])}
            {params.size > 0 && <button type="button" className="text-button" onClick={() => setParams({}, { replace: true })}>Clear all</button>}
          </div>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {results.length} {results.length === 1 ? 'perfume' : 'perfumes'}
      </p>
      {results.length > 0 ? (
        <div className="shop-grid">
          {results.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="empty">
          <p className="tagline">No perfumes match those filters.</p>
          <button type="button" className="line-button" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
        </div>
      )}
    </section>
  )
}
