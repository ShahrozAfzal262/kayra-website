import { useEffect, useState } from 'react'
import Header from '../layout/Header'
import Icon from '../ui/Icon'
import { SLIDES } from '../../js/home'
import { findProduct } from '../../js/products'
import { to } from '../../js/paths'
import '../../styles/Hero.css'

const SLIDE_MS = 6000
const pad = (n) => String(n).padStart(2, '0')

function Hero({ path }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % SLIDES.length), SLIDE_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero">
      <Header path={path} />

      {SLIDES.map((s, i) => {
        const product = findProduct(s.productId)
        const imgClass = [s.fit === 'full' && 'full', product.cropRight && 'crop-right'].filter(Boolean).join(' ')
        return (
          <div key={s.productId} className={i === active ? 'slide active' : 'slide'} aria-hidden={i !== active}>
            <a href={to.product(product.id)} className="hero-media" tabIndex={i === active ? 0 : -1} aria-label={product.name}>
              <img
                src={product.image}
                alt=""
                className={imgClass || undefined}
                style={s.position ? { objectPosition: s.position } : undefined}
              />
            </a>
            <div className="hero-copy">
              <span className="eyebrow"><i />{s.eyebrow}</span>
              <h1>{s.title[0]}<br />{s.title[1]}</h1>
              <p>{s.text}</p>
              <div className="hero-cta">
                <a href={to.shop('new-arrivals')} className="btn btn-light">Shop the Collection <Icon name="arrow" size={16} /></a>
                <a href={to.shop('all')} className="btn btn-ghost">Explore All</a>
              </div>
            </div>
          </div>
        )
      })}

      <div className="hero-dots">
        <span className="num on">{pad(active + 1)}</span>
        <span className="dots-line">
          {SLIDES.map((s, i) => (
            <button
              key={s.productId}
              className={i <= active ? 'fill' : ''}
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </span>
        <span className="num">{pad(SLIDES.length)}</span>
      </div>
    </section>
  )
}

export default Hero
