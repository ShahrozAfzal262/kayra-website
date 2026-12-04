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
public/images/     Product and banner photos
src/
  components/      Shared UI: header, hero, product card, footer…
  pages/           Home, Collection, Product, Cart, Wishlist, Account, Info
  data.js          Products, collections, prices and page content
  router.js        Hash-based page routing
  store.jsx        Bag and wishlist state
  App.jsx          Picks the page for the current URL
  App.css          Site styles
```

To change products, prices or which photo appears on a page, edit `src/data.js`.
