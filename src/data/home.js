import { img } from '../utils/images'

// Home page content: hero slides, features row, category cards and featured arrivals
export const SLIDES = [
  {
    eyebrow: 'New Season',
    title: ['Festive', 'Collection'],
    text: 'Modern ethnic wear for every celebration. Elegant designs, rich fabrics and timeless style.',
    productId: 'haldi-mustard-sharara',
    position: '38% 0%',
  },
  {
    eyebrow: 'Mehndi Edit',
    title: ['Colours of', 'Mehndi'],
    text: 'Emerald raw silk with a vibrant patchwork hem and a fringed yellow dupatta, full of festive colour.',
    productId: 'emerald-gharara-set',
    fit: 'full',
  },
  {
    eyebrow: 'Nikkah & Dholki',
    title: ['Timeless', 'Zardozi'],
    text: 'Rich green silk with hand-worked zardozi necklines, styled with a soft organza dupatta.',
    productId: 'zardozi-green-kurta-set',
    fit: 'full',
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
  'emerald-gharara-set',
  'bottle-green-sharara',
  'zardozi-green-kurta-set',
  'heritage-print-kurta',
]
