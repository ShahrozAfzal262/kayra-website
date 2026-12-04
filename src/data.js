const img = (name) => `/images/${name}`

export const NAV = [
  { label: 'New Arrivals', slug: 'new-arrivals' },
  { label: 'Bridal', slug: 'bridal' },
  { label: 'Formals', slug: 'formals' },
  { label: 'Pret', slug: 'pret' },
  { label: 'Co-ords', slug: 'co-ords' },
  { label: 'Sale', slug: 'sale' },
]

export const PRODUCTS = [
  {
    id: 'haldi-mustard-sharara',
    name: 'Haldi Mustard Sharara Set',
    price: 18999,
    was: 25999,
    image: img('k2.jpg'),
    tags: ['formals', 'new'],
    fabric: 'Chiffon with mirror & thread work',
    includes: 'Shirt, sharara, dupatta, potli',
    desc: 'A sunshine-yellow sharara set covered in mirror work and multicolour floral embroidery. Finished with a sheer embellished dupatta and a matching potli, made for haldi and mayun.',
  },
  {
    id: 'mehroon-velvet-bridal-gharara',
    name: 'Mehroon Velvet Bridal Gharara',
    price: 89999,
    was: 99999,
    image: img('k1.jpg'),
    tags: ['bridal'],
    fabric: 'Velvet & net with zardozi',
    includes: 'Shirt, gharara, 2 dupattas',
    desc: 'A heirloom-inspired bridal gharara in deep mehroon, hand-finished with zardozi, dabka and sequins. Paired with a gold net dupatta and a velvet shawl for the full traditional look.',
  },
  {
    id: 'emerald-gharara-set',
    name: 'Emerald Gharara Set',
    price: 14999,
    was: 19999,
    image: img('k5.jpg'),
    tags: ['formals', 'new'],
    fabric: 'Raw silk with patchwork border',
    includes: 'Shirt, gharara, dupatta',
    desc: 'Emerald raw silk with a vibrant patchwork hem in pink, mustard and orange. The fringed yellow dupatta completes a mehndi look full of colour.',
    cropRight: true,
  },
  {
    id: 'bottle-green-sharara',
    name: 'Bottle Green Sharara',
    price: 11499,
    was: 15999,
    image: img('k3.jpg'),
    tags: ['formals', 'new'],
    fabric: 'Chiffon with sequins',
    includes: 'Shirt, sharara, dupatta',
    desc: 'A graceful bottle green sharara with a sequinned short shirt and scalloped gold borders. Easy to wear, made to dance in.',
  },
  {
    id: 'zardozi-green-kurta-set',
    name: 'Zardozi Green Kurta Set',
    price: 12999,
    was: 16499,
    image: img('k4.jpg'),
    tags: ['formals', 'new'],
    fabric: 'Silk with zardozi',
    includes: 'Kurta, gharara, dupatta',
    desc: 'Rich green silk with a zardozi-worked neckline and borders, styled with a soft organza dupatta. A timeless pick for nikkah and dholki evenings.',
  },
  {
    id: 'aqua-organza-luxury-formal',
    name: 'Aqua Organza Luxury Formal',
    price: 34999,
    was: 39999,
    image: img('k6.jpg'),
    tags: ['bridal', 'formals'],
    fabric: 'Organza with sequins & tilla',
    includes: 'Shirt, lehenga, dupatta',
    desc: 'Sea-green organza scattered with gold sequins and tilla, with tasselled bell sleeves and a printed lehenga. A statement for walimas and receptions.',
  },
  {
    id: 'lilac-garden-printed-silk',
    name: 'Lilac Garden Printed Silk',
    price: 8999,
    was: 10999,
    image: img('w1.webp'),
    tags: ['pret'],
    fabric: 'Printed silk',
    includes: 'Kurta',
    desc: 'A long printed silk kurta with a lilac garden motif, embellished placket and calligraphy border on the sleeves.',
  },
  {
    id: 'maroon-collared-co-ord',
    name: 'Maroon Collared Co-ord',
    price: 6499,
    was: 8999,
    image: img('w2.webp'),
    tags: ['pret', 'co-ords'],
    fabric: 'Soft crepe',
    includes: 'Shirt, trouser',
    desc: 'A relaxed maroon co-ord with a shirt collar and wide-leg trousers. Effortless from office to evening.',
  },
  {
    id: 'heritage-print-kurta',
    name: 'Heritage Print Kurta',
    price: 7999,
    was: 9999,
    image: img('w3.webp'),
    tags: ['pret', 'co-ords', 'new'],
    fabric: 'Printed silk',
    includes: 'Kurta, trouser',
    desc: 'A heritage print kurta in emerald and beige, finished with a lace-edged V neckline, mirror buttons and a tassel tie.',
  },
]

export const discountOf = (p) => Math.round((1 - p.price / p.was) * 100)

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

export const SLIDES = [
  {
    eyebrow: 'New Season',
    title: ['Festive', 'Collection'],
    text: 'Modern ethnic wear for every celebration. Elegant designs, rich fabrics and timeless style.',
    productId: 'haldi-mustard-sharara',
    position: '38% 0%',
  },
  {
    eyebrow: 'Bridal Edit',
    title: ['Timeless', 'Elegance'],
    text: 'Hand-finished embroidery, rich velvets and heirloom details made for your happiest days.',
    productId: 'mehroon-velvet-bridal-gharara',
    position: '50% 16%',
  },
  {
    eyebrow: 'Luxury Formals',
    title: ['Grace in', 'Every Detail'],
    text: 'Organza, sequins and tilla work, made for walimas, receptions and evenings to remember.',
    productId: 'aqua-organza-luxury-formal',
    position: '50% 6%',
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

export const SIZES = ['XS', 'S', 'M', 'L', 'XL']

export const FREE_SHIPPING_FROM = 9999
export const SHIPPING_FEE = 250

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

export const formatPrice = (n) => 'Rs. ' + n.toLocaleString('en-PK')
export const findProduct = (id) => PRODUCTS.find((p) => p.id === id)
