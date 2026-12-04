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
  favicon.svg            KAYRA "K" tab icon
  images/                Product and banner photos (k1–k6, w1–w3)

src/
  main.jsx               Entry point: loads global styles and mounts <App />
  App.jsx                Picks the page for the current URL

  pages/                 One file per page, each with its own CSS
    Home.jsx
    Collection.jsx       #/shop/<slug>   (New Arrivals, Bridal, Formals…)
    Product.jsx          #/product/<id>
    Cart.jsx             #/cart
    Wishlist.jsx         #/wishlist
    Account.jsx          #/account
    Info.jsx             #/page/<slug>   (Shipping, Returns, Size Guide, Contact)
    NotFound.jsx

  components/
    layout/              TopBar, Header, Footer, PageBanner
    home/                Hero, Features, Categories, NewArrivals, Newsletter
    product/             ProductCard, ProductGrid
    ui/                  Icon, EmptyState, QuantityStepper, Toast

  data/                  All site content — edit these to change the store
    products.js          Products: name, price, photo, category, details
    collections.js       Shop pages: title, banner photo, which products show
    home.js              Hero slides, features row, category cards, featured arrivals
    navigation.js        Main menu
    pages.js             Help pages and banner photos for bag / wishlist / account
    shop.js              Sizes and shipping rules

  router/                useRoute (reads the URL) and paths (builds every link)
  store/                 Bag and wishlist, saved in the browser
  utils/                 Price formatting and image paths
  styles/global.css      Colours, fonts, buttons and other shared styles
```

Each component keeps its styles in a CSS file with the same name next to it (for example `Hero.jsx` and `Hero.css`).

## Common changes

| To change… | Edit |
|---|---|
| A product's name, price or photo | `src/data/products.js` |
| Hero slides | `SLIDES` in `src/data/home.js` |
| A shop page's banner photo or text | `src/data/collections.js` |
| Menu links | `src/data/navigation.js` |
| Brand colours and fonts | `:root` in `src/styles/global.css` |
