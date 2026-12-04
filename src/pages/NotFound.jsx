import PageBanner from '../components/PageBanner'
import { PAGE_IMAGES } from '../data'
import { to } from '../router'

function NotFound({ path }) {
  return (
    <>
      <PageBanner path={path} image={PAGE_IMAGES.notFound} title="Page not found" />
      <div className="empty">
        <h2>We couldn't find that page</h2>
        <p>It may have moved. Let's get you back to the collection.</p>
        <a href={to.home} className="btn btn-dark">Back to Home</a>
      </div>
    </>
  )
}

export default NotFound
