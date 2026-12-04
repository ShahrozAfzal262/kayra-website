import Hero from '../components/Hero'
import Features from '../components/Features'
import Categories from '../components/Categories'
import Arrivals from '../components/Arrivals'
import Newsletter from '../components/Newsletter'

function Home({ path }) {
  return (
    <>
      <Hero path={path} />
      <Features />
      <Categories />
      <Arrivals />
      <Newsletter />
    </>
  )
}

export default Home
