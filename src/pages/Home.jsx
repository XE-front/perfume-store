import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import Bottle from '../components/Bottle'
import Hero from '../components/Hero'
import { families, getProduct, products } from '../data/products'
import { usePageTitle } from '../utils/usePageTitle'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// Panel colours are picked from each photo.
const stories = [
  { id: 'paper-rose', background: '#e6e0ea' },
  { id: 'cedar-study', background: '#dcc3a1' },
  { id: 'morning-fig', background: '#f4eee0' },
].map((story) => ({ ...story, product: getProduct(story.id) }))

export default function Home() {
  usePageTitle()
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Lenis eases the wheel; GSAP drives it so both stay on the same frame.
      const lenis = new Lenis()
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (time) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)

      return () => {
        gsap.ticker.remove(tick)
        lenis.destroy()
      }
    })

    mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 721px)' }, ({ conditions }) => {
      if (!conditions.motion) return

      // The whole hero holds still and recedes while the next section slides over it.
      if (conditions.wide) {
        gsap.to('.stage > *', {
          scale: 0.92, opacity: 0.3, transformOrigin: '50% 50%', ease: 'none',
          scrollTrigger: { trigger: '.stage', start: 'top top', end: 'bottom top', scrub: true, pin: '.stage', pinSpacing: false },
        })
      }

      const statement = SplitText.create('.statement', { type: 'words' })
      gsap.from(statement.words, {
        opacity: 0.12, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
      })

      const panels = gsap.utils.toArray('.story')
      panels.forEach((panel, i) => {
        const q = gsap.utils.selector(panel)
        const name = SplitText.create(q('h2'), { type: 'words', mask: 'words' })

        // The photo opens up and the text rises as the panel arrives.
        gsap.timeline({ scrollTrigger: { trigger: panel, start: 'top 80%', end: 'top 15%', scrub: 0.6 } })
          .fromTo(q('.story-photo'), { clipPath: 'inset(18% 14% 18% 14%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0)
          .from(name.words, { yPercent: 105, stagger: 0.15, ease: 'power2.out' }, 0.1)
          .from(q('.story-copy > *'), { y: 40, opacity: 0, stagger: 0.1, ease: 'power2.out' }, 0.3)

        gsap.fromTo(q('img'), { scale: 1.25, yPercent: -6 }, {
          scale: 1.08, yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: true },
        })

        // Hold each panel while the next one slides over it.
        if (conditions.wide && i < panels.length - 1) {
          gsap.to(q('.story-inner'), {
            scale: 0.9, opacity: 0.4, ease: 'none',
            scrollTrigger: { trigger: panel, start: 'top top', end: '+=100%', scrub: true, pin: true, pinSpacing: false },
          })
        }
      })
    })
  }, { scope: root })

  return (
    <div ref={root}>
      <Hero />

      <p className="statement">
        Scents for ordinary days, made to be noticed <em>up close.</em>
      </p>

      {stories.map(({ product: p, background }, i) => (
        <article className={i % 2 ? 'story flip' : 'story'} key={p.id} style={{ background }}>
          <div className="story-inner">
            <Link to={`/shop/${p.id}`} className="story-photo" tabIndex={-1} aria-hidden="true">
              <Bottle product={p} />
            </Link>
            <div className="story-text">
              <h2>{p.name}</h2>
              <div className="story-copy">
                <p className="eyebrow">{p.family}</p>
                <p>{p.description}</p>
                <Link to={`/shop/${p.id}`} className="line-link">Shop {p.name}</Link>
              </div>
            </div>
          </div>
        </article>
      ))}

      <nav className="index" aria-label="Browse by family">
        {families.map((f) => (
          <Link key={f} to={`/shop?family=${f}`}>
            <span>{f}</span>
            <img src={`/images/${products.find((p) => p.family === f).id}.jpg`} alt="" loading="lazy" />
            <small>{products.filter((p) => p.family === f).length} perfumes</small>
          </Link>
        ))}
        <Link to="/shop" className="line-link">View the whole collection</Link>
      </nav>
    </div>
  )
}
