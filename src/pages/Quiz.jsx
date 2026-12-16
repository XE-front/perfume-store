import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/SplitText'
import Bottle from '../components/Bottle'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/cart'
import { questions } from '../data/quiz'
import { getSizes } from '../data/products'
import { formatPrice } from '../utils/format'
import { matchScents } from '../utils/matchScent'
import { usePageTitle } from '../utils/usePageTitle'

gsap.registerPlugin(useGSAP, SplitText)

// Answers are kept in the URL (?a=0,1,1), so Back returns to the previous question and results can be shared.
function readAnswers(value) {
  const answers = []
  for (const [i, part] of (value ?? '').split(',').entries()) {
    const option = questions[i]?.options[Number(part)]
    if (part === '' || !option) break
    answers.push(option)
  }
  return answers
}

export default function Quiz() {
  usePageTitle('Scent Finder')
  const [params, setParams] = useSearchParams()
  const answers = readAnswers(params.get('a'))
  const step = answers.length
  const root = useRef(null)
  const previousStep = useRef(step)

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const title = SplitText.create('h1', { type: 'words', mask: 'words' })
      gsap.from(title.words, { yPercent: 105, duration: 0.8, stagger: 0.05, ease: 'power4.out' })
      gsap.from('.enter', { y: 20, opacity: 0, duration: 0.6, delay: 0.15, stagger: 0.07, ease: 'power3.out' })
    })
  }, { scope: root, dependencies: [step], revertOnUpdate: true })

  // Move focus to the new question so keyboard and screen reader users follow along.
  useEffect(() => {
    if (previousStep.current === step) return
    previousStep.current = step
    root.current.querySelector('h1').focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [step])

  const choose = (index) => {
    const chosen = answers.map((a, i) => questions[i].options.indexOf(a))
    setParams({ a: [...chosen, index].join(',') })
  }
  const back = () => {
    const chosen = answers.map((a, i) => questions[i].options.indexOf(a)).slice(0, -1)
    setParams(chosen.length ? { a: chosen.join(',') } : {})
  }

  return (
    <section className="finder" ref={root}>
      {/* The key gives each step fresh elements to animate. */}
      {step < questions.length ? (
        <Question key={step} step={step} onChoose={choose} onBack={back} />
      ) : (
        <Result key="result" answers={answers} onRestart={() => setParams({})} />
      )}
    </section>
  )
}

function Question({ step, onChoose, onBack }) {
  const { text, options } = questions[step]
  const [preview, setPreview] = useState(0)

  return (
    <div className="question">
      <div className="question-body">
        <div className="progress" role="progressbar" aria-label="Quiz progress" aria-valuemin="1" aria-valuemax={questions.length} aria-valuenow={step + 1}>
          {questions.map((q, i) => <span key={q.text} className={i <= step ? 'done' : ''} />)}
        </div>
        <p className="eyebrow">Question {step + 1} of {questions.length}</p>
        <h1 tabIndex={-1}>{text}</h1>
        <ul className="choices">
          {options.map((o, i) => (
            <li key={o.label} className="enter">
              <button type="button" onClick={() => onChoose(i)} onPointerEnter={() => setPreview(i)} onFocus={() => setPreview(i)}>
                <img src={`/images/${o.image}.jpg`} alt="" />
                <span>{o.label}</span>
                <span aria-hidden="true" className="arrow">→</span>
              </button>
            </li>
          ))}
        </ul>
        {step > 0 && <button type="button" className="line-button" onClick={onBack}>Previous question</button>}
      </div>

      <div className="preview" aria-hidden="true">
        {options.map((o, i) => (
          <img key={o.label} src={`/images/${o.image}.jpg`} alt="" className={i === preview ? 'shown' : ''} />
        ))}
      </div>
    </div>
  )
}

function Result({ answers, onRestart }) {
  const [best, ...others] = matchScents(answers)
  const { product, reasons } = best
  const { addItem } = useCart()
  const sizes = getSizes(product)
  const size = sizes.includes(50) ? 50 : sizes[0]
  const [added, setAdded] = useState(false)

  return (
    <>
      <div className="match">
        <div className="match-photo enter">
          <Bottle product={product} eager />
        </div>
        <div>
          <p className="eyebrow enter">Your scent</p>
          <h1 tabIndex={-1}>{product.name}</h1>
          <p className="tagline enter">{product.tagline}</p>
          <div className="enter">
            <p className="eyebrow">Why this one</p>
            <ul className="reasons">
              {reasons.map((r) => <li key={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</li>)}
            </ul>
          </div>
          <div className="actions enter">
            <button type="button" className="button" onClick={() => { addItem(product.id, size); setAdded(true) }}>
              Add {size} ml · {formatPrice(product.prices[size])}
            </button>
            <Link to={`/shop/${product.id}`} className="button secondary">View details</Link>
          </div>
          <p role="status" className="added">{added && <>Added to your cart. <Link to="/cart">View cart</Link></>}</p>
          <button type="button" className="line-button" onClick={onRestart}>Start over</button>
        </div>
      </div>

      <div className="runners">
        <h2>Also worth trying</h2>
        <div className="shop-grid">
          {others.map((m) => <ProductCard key={m.product.id} product={m.product} />)}
        </div>
      </div>
    </>
  )
}
