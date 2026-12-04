import TopBar from './components/TopBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Account from './pages/Account'
import Info from './pages/Info'
import NotFound from './pages/NotFound'
import { useRoute } from './router'
import { StoreProvider } from './store'
import './App.css'

function Page({ path }) {
  const [, section = '', param] = path.split('/')

  switch (section) {
    case '':
      return <Home path={path} />
    case 'shop':
      return <Collection key={param} slug={param || 'all'} path={path} />
    case 'product':
      return <Product key={param} id={param} path={path} />
    case 'cart':
      return <Cart path={path} />
    case 'wishlist':
      return <Wishlist path={path} />
    case 'account':
      return <Account path={path} />
    case 'page':
      return <Info slug={param} path={path} />
    default:
      return <NotFound path={path} />
  }
}

function App() {
  const path = useRoute()

  return (
    <StoreProvider>
      <TopBar />
      <main className="page">
        <Page path={path} />
      </main>
      <Footer />
    </StoreProvider>
  )
}

export default App
