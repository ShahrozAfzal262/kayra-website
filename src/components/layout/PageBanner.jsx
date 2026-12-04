import Header from './Header'
import { PRODUCTS } from '../../js/products'
import { cutoutOf } from '../../js/images'
import { to } from '../../js/paths'
import '../../styles/PageBanner.css'

// Photos that need their side collage cropped are flagged on the product that uses them
const needsCrop = (image) => PRODUCTS.some((p) => p.image === image && p.cropRight)

// Brown header card for inner pages: menu, breadcrumb, title and the page's photo.
// When the photo has a cut-out, the model stands on the plain brown backdrop like the home hero.
function PageBanner({ path, title, subtitle, crumbs = [], image }) {
  const cutout = image && cutoutOf(image)

  return (
    <section className={image ? 'banner has-image' : 'banner'}>
      <Header path={path} />
      {cutout && (
        <div className="banner-model" key={image}>
          <img src={cutout} alt="" />
        </div>
      )}
      {image && !cutout && (
        <div className="banner-media" key={image}>
          <img src={image} alt="" className={needsCrop(image) ? 'crop-right' : undefined} />
        </div>
      )}
      <div className="banner-copy">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href={to.home}>Home</a>
          {crumbs.map((c) => (
            <span key={c.label}>
              <i>/</i>
              {c.href ? <a href={c.href}>{c.label}</a> : c.label}
            </span>
          ))}
        </nav>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  )
}

export default PageBanner
