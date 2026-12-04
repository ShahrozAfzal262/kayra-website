import { useEffect, useRef, useState } from 'react'
import { StoreContext } from './StoreContext'
import Toast from '../components/ui/Toast'

// Read a saved value from the browser, falling back if missing or corrupt
const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function StoreProvider({ children }) {
  const [wish, setWish] = useState(() => load('kayra-wish', []))
  const [cart, setCart] = useState(() => load('kayra-cart', []))
  const [toast, setToast] = useState('')
  const timer = useRef(null)

  useEffect(() => localStorage.setItem('kayra-wish', JSON.stringify(wish)), [wish])
  useEffect(() => localStorage.setItem('kayra-cart', JSON.stringify(cart)), [cart])

  const notify = (message) => {
    setToast(message)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(''), 2200)
  }

  const toggleWish = (id) =>
    setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))

  const addToCart = (id, size = 'M', qty = 1) => {
    setCart((c) => {
      const i = c.findIndex((x) => x.id === id && x.size === size)
      if (i === -1) return [...c, { id, size, qty }]
      const next = [...c]
      next[i] = { ...next[i], qty: next[i].qty + qty }
      return next
    })
    notify('Added to your bag')
  }

  // A quantity of 0 removes the line
  const setQty = (id, size, qty) =>
    setCart((c) =>
      qty <= 0
        ? c.filter((x) => !(x.id === id && x.size === size))
        : c.map((x) => (x.id === id && x.size === size ? { ...x, qty } : x)),
    )

  const cartCount = cart.reduce((sum, x) => sum + x.qty, 0)

  return (
    <StoreContext.Provider value={{ wish, toggleWish, cart, addToCart, setQty, cartCount }}>
      {children}
      <Toast message={toast} />
    </StoreContext.Provider>
  )
}

export default StoreProvider
