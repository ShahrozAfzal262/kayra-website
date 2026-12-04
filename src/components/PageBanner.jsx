import Header from './Header'
import { to } from '../router'

function PageBanner({ path, title, subtitle, crumbs = [], image, cropRight = false }) {
  return (
    <section className={image ? 'banner has-image' : 'banner'}>
      <Header path={path} />
      {image && (
        <div className="banner-media" key={image}>
          <img src={image} alt="" className={cropRight ? 'crop-right' : undefined} />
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
