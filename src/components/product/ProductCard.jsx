import Icon from '../ui/Icon'
import { discountOf, formatPrice } from '../../js/format'
import { to } from '../../js/paths'
import { cutoutOf } from '../../js/images'
import { useStore } from '../../js/StoreContext'
import '../../styles/ProductCard.css'

function ProductCard({ product: p }) {
  const { wish, toggleWish, addToCart } = useStore()
  const liked = wish.includes(p.id)
  const cutout = cutoutOf(p.image)

  return (
    <article className="product">
      <div className="product-img">
        <a href={to.product(p.id)} aria-label={p.name}>
          <img
            src={cutout || p.image}
            alt={p.name}
            loading="lazy"
            className={cutout ? 'cutout' : p.cropRight ? 'crop-right' : undefined}
          />
        </a>
        <button
          className={liked ? 'wish on' : 'wish'}
          onClick={() => toggleWish(p.id)}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Icon name="heart" size={16} />
        </button>
        <button className="quick-add" onClick={() => addToCart(p.id)}>Add to Bag</button>
      </div>
      <h3><a href={to.product(p.id)}>{p.name}</a></h3>
      <div className="price">
        <strong>{formatPrice(p.price)}</strong>
        <s>{formatPrice(p.was)}</s>
        <span>{discountOf(p)}% OFF</span>
      </div>
    </article>
  )
}

export default ProductCard
