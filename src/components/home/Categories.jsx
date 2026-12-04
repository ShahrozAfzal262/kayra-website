import Icon from '../ui/Icon'
import { CATEGORIES } from '../../js/home'
import { to } from '../../js/paths'
import '../../styles/Categories.css'

function Categories() {
  return (
    <section className="categories">
      {CATEGORIES.map((c) => (
        <a href={to.shop(c.slug)} className="cat" key={c.slug}>
          <img src={c.image} alt={c.title} loading="lazy" />
          <div className="cat-label">
            <h3>{c.title}</h3>
            <span>{c.text}</span>
          </div>
          <span className="cat-arrow"><Icon name="arrowUp" size={16} /></span>
        </a>
      ))}
    </section>
  )
}

export default Categories
