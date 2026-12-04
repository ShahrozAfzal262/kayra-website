import { useState } from 'react'
import Icon from '../ui/Icon'
import { NAV } from '../../js/navigation'
import { to } from '../../js/paths'
import { useStore } from '../../js/StoreContext'
import '../../styles/Header.css'

function Header({ path }) {
  const [open, setOpen] = useState(false)
  const { wish, cartCount } = useStore()
  const close = () => setOpen(false)

  return (
    <header className="nav">
      <a href={to.home} className="logo">KAYRA</a>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {NAV.map((item) => (
          <a
            key={item.slug}
            href={to.shop(item.slug)}
            className={path === `/shop/${item.slug}` ? 'active' : undefined}
            onClick={close}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="nav-icons">
        <a href={to.shop('all')} aria-label="Search all products"><Icon name="search" /></a>
        <a href={to.account} aria-label="Account" className="hide-sm"><Icon name="user" /></a>
        <a href={to.wishlist} aria-label="Wishlist" className="badge-wrap">
          <Icon name="heart" />
          {wish.length > 0 && <span className="badge">{wish.length}</span>}
        </a>
        <a href={to.cart} aria-label="Shopping bag" className="badge-wrap">
          <Icon name="bag" />
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </a>
        <button aria-label="Menu" className="menu-btn" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}

export default Header
