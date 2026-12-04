import Icon from './Icon'
import ProductCard from './ProductCard'
import { HOME_ARRIVALS, findProduct } from '../data'
import { to } from '../router'

function Arrivals() {
  return (
    <section className="arrivals">
      <div className="arrivals-intro">
        <span className="kicker">Our Collection</span>
        <h2>New<br />Arrivals</h2>
        <p>Discover the latest styles designed for the modern woman.</p>
        <a href={to.shop('new-arrivals')} className="btn btn-dark">Shop New Arrivals <Icon name="arrow" size={16} /></a>
      </div>
      <div className="products">
        {HOME_ARRIVALS.map((id) => (
          <ProductCard key={id} product={findProduct(id)} />
        ))}
      </div>
    </section>
  )
}

export default Arrivals
