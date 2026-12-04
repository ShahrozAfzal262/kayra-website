import { img } from '../utils/images'
import { discountOf } from '../utils/format'

// One entry per shop page (#/shop/<key>): banner text, banner image and which products it shows
export const COLLECTIONS = {
  all: {
    title: 'All Collections',
    image: img('k6.jpg'),
    subtitle: 'Every piece, for every occasion.',
    filter: () => true,
  },
  'new-arrivals': {
    title: 'New Arrivals',
    image: img('k5.jpg'),
    subtitle: 'Discover the latest styles designed for the modern woman.',
    filter: (p) => p.tags.includes('new'),
  },
  bridal: {
    title: 'Bridal',
    image: img('k1.jpg'),
    subtitle: 'Heirlooms in the making, for your most special day.',
    filter: (p) => p.tags.includes('bridal'),
  },
  formals: {
    title: 'Formals',
    image: img('k6.jpg'),
    subtitle: 'Festive pieces for mehndi, nikkah and every celebration.',
    filter: (p) => p.tags.includes('formals'),
  },
  pret: {
    title: 'Pret',
    image: img('w1.webp'),
    subtitle: 'Ready to wear, from everyday to elegant.',
    filter: (p) => p.tags.includes('pret'),
  },
  'co-ords': {
    title: 'Co-ords',
    image: img('w2.webp'),
    subtitle: 'Chic, comfortable and perfectly matched.',
    filter: (p) => p.tags.includes('co-ords'),
  },
  sale: {
    title: 'Sale',
    image: img('k2.jpg'),
    subtitle: 'Favourites at 25% off and more, while stocks last.',
    filter: (p) => discountOf(p) >= 25,
  },
}
