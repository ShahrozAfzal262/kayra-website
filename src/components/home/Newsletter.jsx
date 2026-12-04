import { useState } from 'react'
import Icon from '../ui/Icon'
import '../../styles/Newsletter.css'

// Thin line drawing of a leaf sprig, used as decoration
function Leaf() {
  return (
    <svg className="leaf" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path d="M8 72C34 58 62 40 112 8" />
      <path d="M34 57c-4-12 0-22 10-28 3 12-1 21-10 28Z" />
      <path d="M34 57c-12-2-20 2-24 10 12 3 20 0 24-10Z" />
      <path d="M58 41c-3-12 2-21 13-26 2 12-3 20-13 26Z" />
      <path d="M58 41c-11-3-20 0-25 8 11 4 20 1 25-8Z" />
      <path d="M82 25c-2-10 3-17 12-21 1 10-3 17-12 21Z" />
      <path d="M82 25c-9-2-16 1-20 8 9 3 16 0 20-8Z" />
    </svg>
  )
}

function Newsletter() {
  const [done, setDone] = useState(false)

  return (
    <section className="newsletter">
      <div className="newsletter-copy">
        <h2>Stay in the KAYRA Circle</h2>
        <p>Get new collection updates, styling insights and exclusive offers.</p>
      </div>
      <Leaf />
      {done ? (
        <p className="thanks">Thank you — welcome to the circle ✨</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
          <input type="email" required placeholder="Enter your email address" aria-label="Email address" />
          <button type="submit">Subscribe <Icon name="arrow" size={14} /></button>
        </form>
      )}
    </section>
  )
}

export default Newsletter
