import { useState } from 'react'
import Icon from '../ui/Icon'
import '../../styles/Newsletter.css'

function Newsletter() {
  const [done, setDone] = useState(false)

  return (
    <section className="newsletter">
      <div>
        <h2>Stay in the KAYRA Circle</h2>
        <p>Get new collection updates, styling insights and exclusive offers.</p>
      </div>
      {done ? (
        <p className="thanks">Thank you — welcome to the circle ✨</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
          <Icon name="mail" size={18} />
          <input type="email" required placeholder="Enter your email address" aria-label="Email address" />
          <button className="btn btn-dark" type="submit">Subscribe <Icon name="arrow" size={16} /></button>
        </form>
      )}
    </section>
  )
}

export default Newsletter
