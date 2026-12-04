export const formatPrice = (n) => 'Rs. ' + n.toLocaleString('en-PK')

// Percentage saved against the original price, rounded
export const discountOf = (product) => Math.round((1 - product.price / product.was) * 100)
