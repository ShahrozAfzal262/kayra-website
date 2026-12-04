import { useEffect, useState } from 'react'
import PageBanner from '../components/PageBanner'
import ProductCard from '../components/ProductCard'
import Icon from '../components/Icon'
import NotFound from './NotFound'
import { COLLECTIONS, PRODUCTS, SIZES, discountOf, findProduct, formatPrice } from '../data'
import { to } from '../router'
import { useStore } from '../storeContext'

function Product({ id, path }) {
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)
  const [zoom, setZoom] = useState(false)
  const { wish, toggleWish, addToCart } = useStore()
  const p = findProduct(id)

  useEffect(() => {
    if (!zoom) return
    const onKey = (e) => e.key === 'Escape' && setZoom(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [zoom])

  if (!p) return <NotFound path={path} />

  const mainTag = p.tags.find((t) => t !== 'new' && COLLECTIONS[t]) || 'all'
  const liked = wish.includes(p.id)
  const related = [
    ...PRODUCTS.filter((x) => x.id !== p.id && x.tags.includes(mainTag)),
    ...PRODUCTS.filter((x) => x.id !== p.id && !x.tags.includes(mainTag)),
  ].slice(0, 4)

  return (
    <>
      <PageBanner
        path={path}
        title={p.name}
        image={p.image}
        cropRight={p.cropRight}
        crumbs={[
          { label: COLLECTIONS[mainTag].title, href: to.shop(mainTag) },
          { label: p.name },
        ]}
      />

      <section className="pdp">
        <button className="pdp-img" onClick={() => setZoom(true)} aria-label="Open full image">
          <img src={p.image} alt={p.name} className={p.cropRight ? 'crop-right' : undefined} />
          <span className="zoom-hint"><Icon name="search" size={14} /> Click to view full image</span>
        </button>

        <div className="pdp-info">
          <span className="kicker">{COLLECTIONS[mainTag].title}</span>
          <h2>{p.name}</h2>
          <div className="price big">
            <strong>{formatPrice(p.price)}</strong>
            <s>{formatPrice(p.was)}</s>
            <span>{discountOf(p)}% OFF</span>
          </div>
          <p className="pdp-desc">{p.desc}</p>

          <div className="pdp-label">
            Size <a href={to.info('size-guide')}>Size guide</a>
          </div>
          <div className="sizes">
            {SIZES.map((s) => (
              <button key={s} className={s === size ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>
            ))}
          </div>

          <div className="pdp-actions">
            <div className="stepper">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">+</button>
            </div>
            <button className="btn btn-dark grow" onClick={() => addToCart(p.id, size, qty)}>
              Add to Bag <Icon name="bag" size={16} />
            </button>
            <button
              className={liked ? 'icon-btn on' : 'icon-btn'}
              onClick={() => toggleWish(p.id)}
              aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Icon name="heart" size={18} />
            </button>
          </div>

          <dl className="pdp-details">
            <div><dt>Fabric</dt><dd>{p.fabric}</dd></div>
            <div><dt>Includes</dt><dd>{p.includes}</dd></div>
            <div><dt>Delivery</dt><dd>3–5 working days across Pakistan</dd></div>
            <div><dt>Returns</dt><dd><a href={to.info('returns')}>7-day easy returns</a></dd></div>
          </dl>
        </div>
      </section>

      <section className="related">
        <h2>You May Also Like</h2>
        <div className="grid">
          {related.map((r) => <ProductCard key={r.id} product={r} />)}
        </div>
      </section>

      {zoom && (
        <div className="lightbox" onClick={() => setZoom(false)} role="dialog" aria-label={p.name}>
          <button className="lightbox-close" aria-label="Close"><Icon name="close" size={22} /></button>
          <img src={p.image} alt={p.name} />
        </div>
      )}
    </>
  )
}

export default Product
