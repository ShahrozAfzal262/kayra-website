import { img } from '../utils/images'

// Help pages (#/page/<key>)
export const INFO_PAGES = {
  shipping: {
    title: 'Shipping',
    image: img('k5.jpg'),
    body: [
      'We deliver all across Pakistan. Orders are dispatched within 2–3 working days and usually arrive within 3–5 working days.',
      'Shipping is free on all orders above Rs. 9,999. A flat fee of Rs. 250 applies to smaller orders.',
      'Custom and bridal pieces are made to order and take 4–6 weeks. Our team will confirm timelines with you directly.',
    ],
  },
  returns: {
    title: 'Returns & Exchange',
    image: img('w3.webp'),
    body: [
      'You can return or exchange unworn items with their original tags within 7 days of delivery.',
      'Sale items and custom or bridal orders can be exchanged for size only and cannot be refunded.',
      'To start a return, contact our support team with your order number.',
    ],
  },
  'size-guide': {
    title: 'Size Guide',
    image: img('w1.webp'),
    body: [
      'XS: Bust 32", Waist 26", Hip 35"',
      'S: Bust 34", Waist 28", Hip 37"',
      'M: Bust 36", Waist 30", Hip 39"',
      'L: Bust 39", Waist 33", Hip 42"',
      'XL: Bust 42", Waist 36", Hip 45"',
      'If you are between sizes, we recommend choosing the larger size.',
    ],
  },
  contact: {
    title: 'Contact Us',
    image: img('k2.jpg'),
    body: [
      'Our customer support team is available Monday to Saturday, 10 AM to 7 PM.',
      'Message us on Instagram or WhatsApp, or write to us by email, and we will get back to you within one working day.',
    ],
  },
}

// Banner images for pages that are not a collection, product or info page
export const PAGE_IMAGES = {
  cart: img('k5.jpg'),
  wishlist: img('k1.jpg'),
  account: img('k6.jpg'),
  notFound: img('k2.jpg'),
}
