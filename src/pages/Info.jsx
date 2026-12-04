import PageBanner from '../components/layout/PageBanner'
import NotFound from './NotFound'
import { INFO_PAGES } from '../js/pages'
import { to } from '../js/paths'
import '../styles/Info.css'

function Info({ slug, path }) {
  const page = INFO_PAGES[slug]
  if (!page) return <NotFound path={path} />

  return (
    <>
      <PageBanner path={path} image={page.image} title={page.title} crumbs={[{ label: 'Help' }, { label: page.title }]} />
      <article className="info">
        {page.body.map((text) => <p key={text}>{text}</p>)}
        <nav className="info-links">
          {Object.entries(INFO_PAGES).map(([key, p]) => (
            <a key={key} href={to.info(key)} className={key === slug ? 'chip on' : 'chip'}>{p.title}</a>
          ))}
        </nav>
      </article>
    </>
  )
}

export default Info
