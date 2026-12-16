import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/SplitText'
import Bottle from './Bottle'
import { getProduct } from '../data/products'

gsap.registerPlugin(useGSAP, SplitText)

// Each scene takes its colours from the way that perfume was photographed.
const scenes = [
  { id: 'amber-hour', background: '#d9c2a3', ink: '#3b2414' },
  { id: 'night-jasmine', background: '#0d1030', ink: '#eee9ff' },
  { id: 'salt-air', background: '#d8d2c9', ink: '#2e2c28' },
  { id: 'vetiver-rain', background: '#cfd6dc', ink: '#17262b' },
].map((scene) => ({ ...scene, product: getProduct(scene.id) }))

export default function Hero() {
  const [active, setActive] = useState(0)
  const root = useRef(null)
  const { product, background, ink } = scenes[active]

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const name = SplitText.create('.hero-name', { type: 'words,chars', mask: 'words' })

      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .fromTo('.hero-photo', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2 })
        .from('.hero-photo img', { scale: 1.35, duration: 1.8 }, 0)
        .from(name.chars, { yPercent: 110, duration: 0.9, stagger: 0.035 }, 0.2)
        .from('.hero-detail > *', { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.5)
    })
  }, { scope: root, dependencies: [active], revertOnUpdate: true })

  return (
    <section className="stage" ref={root} style={{ '--stage': background, '--ink': ink }}>
      {/* The key gives every scene fresh elements for the text splitter to work on. */}
      <div className="stage-body">
        <div className="stage-inner" key={product.id}>
          <h1 className="hero-name">{product.name}</h1>
          <div className="hero-photo">
            <Bottle product={product} eager />
          </div>
          <div className="hero-detail">
            <p className="eyebrow">No. 0{active + 1} · {product.family}</p>
            <p className="tagline">{product.tagline}</p>
            <p>{product.notes.top[0]}, {product.notes.heart[0].toLowerCase()} and {product.notes.base[0].toLowerCase()}.</p>
            <Link to={`/shop/${product.id}`} className="line-link">Discover the scent</Link>
          </div>
        </div>
      </div>

      <div className="hero-picker" role="group" aria-label="Choose a featured perfume">
        {scenes.map((scene, i) => (
          <button key={scene.id} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            <img src={`/images/${scene.id}.jpg`} alt="" />
            <span>{scene.product.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
