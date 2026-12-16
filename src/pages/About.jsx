import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { usePageTitle } from '../utils/usePageTitle'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

const beliefs = [
  { title: 'Few ingredients', text: 'Each scent is built around a handful of notes you can actually pick out.' },
  { title: 'Made for every day', text: 'Nothing saved for special occasions. These are for work, errands and slow mornings.' },
  { title: 'Named for moments', text: 'Salt air, old shelves, the last warm light. The name tells you the mood first.' },
]

const layers = [
  { title: 'Top', time: 'First 15 minutes', text: 'Bright and quick to fade, such as citrus or pear.' },
  { title: 'Heart', time: 'The next few hours', text: 'The character of the scent, such as rose, fig or cedar.' },
  { title: 'Base', time: 'Until you wash it off', text: 'Deep and slow, such as musk, amber or leather.' },
]

export default function About() {
  usePageTitle('About')
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const title = SplitText.create('h1', { type: 'words', mask: 'words' })
      gsap.from(title.words, { yPercent: 105, duration: 0.9, stagger: 0.05, ease: 'power4.out' })

      gsap.fromTo('.about-banner img', { yPercent: -2.5 }, {
        yPercent: 2.5, ease: 'none',
        scrollTrigger: { trigger: '.about-banner', start: 'top bottom', end: 'bottom top', scrub: true },
      })

      gsap.utils.toArray('.rise').forEach((group) => {
        gsap.from(group.children, {
          y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
        })
      })
    })
  }, { scope: root })

  return (
    <div className="about" ref={root}>
      <section className="about-intro">
        <p className="eyebrow">About Aurel &amp; Moss</p>
        <h1>Scents you can wear on an ordinary Tuesday.</h1>
      </section>

      <div className="about-banner">
        <img src="/images/amber-hour.jpg" alt="Amber perfume bottle resting on folded satin" />
      </div>

      <section className="about-story rise">
        <h2>The idea</h2>
        <p>
          Aurel &amp; Moss is an imagined perfume house. It started from a simple thought: a fragrance
          does not need to announce you. It can sit close, and be noticed by the people who come near.
        </p>
      </section>

      <section>
        <ul className="beliefs rise">
          {beliefs.map((b) => (
            <li key={b.title}>
              <h3>{b.title}</h3>
              <p className="muted">{b.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-layers">
        <img src="/images/salt-air.jpg" alt="Perfume bottle lying among pale stones" loading="lazy" />
        <div>
          <h2>How a scent unfolds</h2>
          <ol className="rise">
            {layers.map((l) => (
              <li key={l.title}>
                <h3>{l.title}</h3>
                <p className="eyebrow">{l.time}</p>
                <p className="muted">{l.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-end rise">
        <h2>Not sure where to start?</h2>
        <div className="actions">
          <Link to="/quiz" className="button">Find your scent</Link>
          <Link to="/shop" className="button secondary">View the collection</Link>
        </div>
        <p className="muted">
          This is a front-end portfolio project built with React, Vite and GSAP. The brand, products and
          prices are fictional. Photos are from Unsplash.
        </p>
      </section>
    </div>
  )
}
