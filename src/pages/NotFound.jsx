import PageBanner from '../components/layout/PageBanner'
import EmptyState from '../components/ui/EmptyState'
import { PAGE_IMAGES } from '../data/pages'
import { to } from '../router/paths'

function NotFound({ path }) {
  return (
    <>
      <PageBanner path={path} image={PAGE_IMAGES.notFound} title="Page not found" />
      <EmptyState title="We couldn't find that page" text="It may have moved. Let's get you back to the collection.">
        <a href={to.home} className="btn btn-dark">Back to Home</a>
      </EmptyState>
    </>
  )
}

export default NotFound
