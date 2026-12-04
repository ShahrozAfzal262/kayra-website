import { useState } from 'react'
import PageBanner from '../components/layout/PageBanner'
import EmptyState from '../components/ui/EmptyState'
import QuantityStepper from '../components/ui/QuantityStepper'
import Icon from '../components/ui/Icon'
import { findProduct } from '../data/products'
import { PAGE_IMAGES } from '../data/pages'
import { FREE_SHIPPING_FROM, SHIPPING_FEE } from '../data/shop'
import { formatPrice } from '../utils/format'
import { to } from '../router/paths'
import { useStore } from '../store/StoreContext'
import './Cart.css'

function Cart({ path }) {
  const { cart, setQty } = useStore()
  const [note, setNote] = useState(false)
  const lines = cart.map((line) => ({ ...line, product: findProduct(line.id) })).filter((l) => l.product)
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0)
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE

  return (
    <>
      <PageBanner path={path} image={PAGE_IMAGES.cart} title="Your Bag" crumbs={[{ label: 'Bag' }]} />

      {lines.length === 0 ? (
        <EmptyState title="Your bag is empty" text="Looks like you haven't added anything yet.">
          <a href={to.shop('new-arrivals')} className="btn btn-dark">Shop New Arrivals <Icon name="arrow" size={16} /></a>
        </EmptyState>
      ) : (
        <section className="cart">
          <div className="cart-lines">
            {lines.map(({ product: p, size, qty }) => (
              <div className="cart-line" key={p.id + size}>
                <a href={to.product(p.id)} className="cart-thumb">
                  <img src={p.image} alt={p.name} className={p.cropRight ? 'crop-right' : undefined} />
                </a>
                <div className="cart-meta">
                  <a href={to.product(p.id)}><h3>{p.name}</h3></a>
                  <span>Size: {size}</span>
                  <strong>{formatPrice(p.price)}</strong>
                </div>
                <QuantityStepper value={qty} min={0} onChange={(q) => setQty(p.id, size, q)} />
                <strong className="cart-total">{formatPrice(p.price * qty)}</strong>
                <button className="remove" onClick={() => setQty(p.id, size, 0)} aria-label="Remove item">
                  <Icon name="close" size={16} />
                </button>
              </div>
            ))}
          </div>

          <aside className="summary">
            <h2>Order Summary</h2>
            <div><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div><span>Shipping</span><span>{shipping ? formatPrice(shipping) : 'Free'}</span></div>
            {shipping > 0 && (
              <small>Add {formatPrice(FREE_SHIPPING_FROM - subtotal)} more for free shipping.</small>
            )}
            <div className="summary-total"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
            <button className="btn btn-dark grow" onClick={() => setNote(true)}>
              Proceed to Checkout <Icon name="arrow" size={16} />
            </button>
            {note && <small>Online checkout is coming soon. Please <a href={to.info('contact')}>contact us</a> to place your order.</small>}
            <a href={to.shop('all')} className="continue">Continue shopping</a>
          </aside>
        </section>
      )}
    </>
  )
}

export default Cart
