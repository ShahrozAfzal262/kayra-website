import { img } from './images'

// Home page content: hero slides, features row, category cards and featured arrivals
export const SLIDES = [
  {
    eyebrow: 'New Season',
    title: ['Festive', 'Collection'],
    text: 'Modern ethnic wear for every celebration. Elegant designs, rich fabrics and timeless style.',
    productId: 'haldi-mustard-sharara',
  },
  {
    eyebrow: 'Evening Edit',
    title: ['Velvet', 'Evenings'],
    text: 'Rich maroon velvet anarkalis with gold zardozi motifs and a sheer embroidered dupatta, made for winter evenings.',
    productId: 'maroon-velvet-anarkali',
  },
  {
    eyebrow: 'Bridal Edit',
    title: ['Heirloom', 'Bridals'],
    text: 'Deep mehroon velvet hand-finished with zardozi, dabka and sequins, for your most special day.',
    productId: 'mehroon-velvet-bridal-gharara',
  },
]

export const FEATURES = [
  { icon: 'truck', title: 'Free Shipping', text: 'On all orders above Rs. 9,999' },
  { icon: 'return', title: 'Easy Returns', text: '7-day hassle-free returns' },
  { icon: 'card', title: 'Secure Payments', text: '100% safe & encrypted' },
  { icon: 'chat', title: 'Customer Support', text: 'Mon – Sat, 10 AM to 7 PM' },
]

export const CATEGORIES = [
  { title: 'Bridal', text: 'Heirlooms in the Making', image: img('k1.jpg'), slug: 'bridal' },
  { title: 'Formals', text: 'Celebrate in Style', image: img('k6.jpg'), slug: 'formals' },
  { title: 'Pret', text: 'Everyday to Elegant', image: img('w1.webp'), slug: 'pret' },
  { title: 'Co-ords', text: 'Chic & Comfortable', image: img('w2.webp'), slug: 'co-ords' },
]

export const HOME_ARRIVALS = [
  'maroon-velvet-anarkali',
  'bottle-green-sharara',
  'zardozi-green-kurta-set',
  'heritage-print-kurta',
]
