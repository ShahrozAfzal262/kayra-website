// Every link in the site is built from these, so URLs only change here
export const to = {
  home: '#/',
  shop: (slug) => `#/shop/${slug}`,
  product: (id) => `#/product/${id}`,
  info: (slug) => `#/page/${slug}`,
  cart: '#/cart',
  wishlist: '#/wishlist',
  account: '#/account',
}
