import { createContext, useContext } from 'react'

export const StoreContext = createContext(null)

// Bag and wishlist: { wish, toggleWish, cart, addToCart, setQty, cartCount }
export const useStore = () => useContext(StoreContext)
