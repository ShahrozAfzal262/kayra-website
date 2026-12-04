import Hero from '../components/home/Hero'
import Features from '../components/home/Features'
import Categories from '../components/home/Categories'
import NewArrivals from '../components/home/NewArrivals'
import Newsletter from '../components/home/Newsletter'

function Home({ path }) {
  return (
    <>
      <Hero path={path} />
      <Features />
      <Categories />
      <NewArrivals />
      <Newsletter />
    </>
  )
}

export default Home
