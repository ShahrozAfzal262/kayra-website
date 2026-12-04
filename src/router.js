import { useEffect, useState } from 'react'

// Tiny hash router: "#/shop/bridal" -> "/shop/bridal"
const readPath = () => window.location.hash.replace(/^#/, '') || '/'

export function useRoute() {
  const [path, setPath] = useState(readPath)

  useEffect(() => {
    const onChange = () => {
      setPath(readPath())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return path
}

export const to = {
  home: '#/',
  shop: (slug) => `#/shop/${slug}`,
  product: (id) => `#/product/${id}`,
  info: (slug) => `#/page/${slug}`,
  cart: '#/cart',
  wishlist: '#/wishlist',
  account: '#/account',
}
