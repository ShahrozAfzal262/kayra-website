import PageBanner from '../components/layout/PageBanner'
import ProductGrid from '../components/product/ProductGrid'
import EmptyState from '../components/ui/EmptyState'
import { findProduct } from '../data/products'
import { PAGE_IMAGES } from '../data/pages'
import { to } from '../router/paths'
import { useStore } from '../store/StoreContext'

function Wishlist({ path }) {
  const { wish } = useStore()
  const items = wish.map(findProduct).filter(Boolean)

  return (
    <>
      <PageBanner
        path={path}
        image={PAGE_IMAGES.wishlist}
        title="Wishlist"
        subtitle="The pieces you love, saved in one place."
        crumbs={[{ label: 'Wishlist' }]}
      />
      {items.length ? (
        <ProductGrid products={items} spacing="padded-top" />
      ) : (
        <EmptyState title="Your wishlist is empty" text="Tap the heart on any product to save it here.">
          <a href={to.shop('all')} className="btn btn-dark">Explore the Collection</a>
        </EmptyState>
      )}
    </>
  )
}

export default Wishlist
