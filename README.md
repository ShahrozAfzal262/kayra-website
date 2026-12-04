# KAYRA — Ethnic Wear Store

A storefront for KAYRA, a modern ethnic wear brand, built with React and Vite.

## Features

- Home page with an auto-playing hero slider, category cards and new arrivals
- A separate page for each collection (New Arrivals, Bridal, Formals, Pret, Co-ords, Sale) with search and price sorting
- Product pages with size and quantity selection and a full-screen image view
- Shopping bag and wishlist, saved in the browser
- Help pages for shipping, returns, size guide and contact
- Responsive layout for mobile, tablet and desktop

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint the code with oxlint |

## Project structure

```
public/
  favicon.svg              KAYRA "K" tab icon
  images/                  Product and banner photos (k1–k6, w1–w3)
    cutouts/               Same photos with the background removed (model only),
                           shown on the plain brown / peach backdrops

src/
  main.jsx                 Entry point: loads global styles and mounts <App />
  App.jsx                  Picks the page for the current URL

  pages/                   One .jsx file per page
    Home, Collection, Product, Cart, Wishlist, Account, Info, NotFound

  components/              Only .jsx files
    layout/                TopBar, Header, Footer, PageBanner
    home/                  Hero, Features, Categories, NewArrivals, Newsletter
    product/               ProductCard, ProductGrid
    ui/                    Icon, EmptyState, QuantityStepper, Toast
    store/                 StoreProvider (bag and wishlist)

  styles/                  All CSS
    global.css             Colours, fonts, buttons and other shared styles
    <Name>.css             One file per component or page, same name (Hero.css, Cart.css…)

  js/                      All plain JavaScript
    products.js            Products: name, price, photo, category, details
    collections.js         Shop pages: title, banner photo, which products show
    home.js                Hero slides, features row, category cards, featured arrivals
    navigation.js          Main menu
    pages.js               Help pages and banner photos for bag / wishlist / account
    shop.js                Sizes and shipping rules
    paths.js               Builds every link in the site
    useRoute.js            Reads the current URL
    StoreContext.js        useStore() hook for the bag and wishlist
    format.js              Price formatting and discount
    images.js              Image path helper and cut-out lookup
```

## Common changes

| To change… | Edit |
|---|---|
| A product's name, price or photo | `src/js/products.js` |
| Hero slides | `SLIDES` in `src/js/home.js` |
| A shop page's banner photo or text | `src/js/collections.js` |
| Menu links | `src/js/navigation.js` |
| Brand colours and fonts | `:root` in `src/styles/global.css` |
| How a component looks | `src/styles/<ComponentName>.css` |
