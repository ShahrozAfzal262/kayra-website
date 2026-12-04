import ProductCard from './ProductCard'
import '../../styles/ProductGrid.css'

// spacing: 'padded' (below a toolbar) or 'padded-top' (straight after the banner)
function ProductGrid({ products, spacing }) {
  return (
    <div className={spacing ? `product-grid ${spacing}` : 'product-grid'}>
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}

export default ProductGrid
