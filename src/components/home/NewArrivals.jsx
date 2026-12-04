import Icon from '../ui/Icon'
import ProductGrid from '../product/ProductGrid'
import { HOME_ARRIVALS } from '../../js/home'
import { findProduct } from '../../js/products'
import { to } from '../../js/paths'
import '../../styles/NewArrivals.css'

const products = HOME_ARRIVALS.map(findProduct)

function NewArrivals() {
  return (
    <section className="arrivals">
      <div className="arrivals-intro">
        <span className="kicker">Our Collection</span>
        <h2>New<br />Arrivals</h2>
        <p>Discover the latest styles designed for the modern woman.</p>
        <a href={to.shop('new-arrivals')} className="btn btn-dark">Shop New Arrivals <Icon name="arrow" size={16} /></a>
      </div>
      <ProductGrid products={products} />
    </section>
  )
}

export default NewArrivals
