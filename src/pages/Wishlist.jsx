import PageBanner from '../components/PageBanner'
import ProductCard from '../components/ProductCard'
import { PAGE_IMAGES, findProduct } from '../data'
import { to } from '../router'
import { useStore } from '../storeContext'

function Wishlist({ path }) {
  const { wish } = useStore()
  const items = wish.map(findProduct).filter(Boolean)

  return (
    <>
      <PageBanner path={path} image={PAGE_IMAGES.wishlist} title="Wishlist" subtitle="The pieces you love, saved in one place." crumbs={[{ label: 'Wishlist' }]} />
      {items.length ? (
        <div className="grid spaced">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="empty">
          <h2>Your wishlist is empty</h2>
          <p>Tap the heart on any product to save it here.</p>
          <a href={to.shop('all')} className="btn btn-dark">Explore the Collection</a>
        </div>
      )}
    </>
  )
}

export default Wishlist
