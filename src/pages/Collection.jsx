import { useState } from 'react'
import PageBanner from '../components/layout/PageBanner'
import ProductGrid from '../components/product/ProductGrid'
import EmptyState from '../components/ui/EmptyState'
import Icon from '../components/ui/Icon'
import NotFound from './NotFound'
import { COLLECTIONS } from '../data/collections'
import { NAV } from '../data/navigation'
import { PRODUCTS } from '../data/products'
import { to } from '../router/paths'
import './Collection.css'

const SORTS = {
  featured: () => 0,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
}

function Collection({ slug, path }) {
  const [sort, setSort] = useState('featured')
  const [query, setQuery] = useState('')
  const collection = COLLECTIONS[slug]
  if (!collection) return <NotFound path={path} />

  const q = query.trim().toLowerCase()
  const items = PRODUCTS.filter(collection.filter)
    .filter((p) => !q || p.name.toLowerCase().includes(q))
    .sort(SORTS[sort])

  return (
    <>
      <PageBanner
        path={path}
        title={collection.title}
        subtitle={collection.subtitle}
        image={collection.image}
        crumbs={[{ label: 'Shop', href: to.shop('all') }, { label: collection.title }]}
      />

      <div className="chips">
        <a href={to.shop('all')} className={slug === 'all' ? 'chip on' : 'chip'}>All</a>
        {NAV.map((n) => (
          <a key={n.slug} href={to.shop(n.slug)} className={slug === n.slug ? 'chip on' : 'chip'}>{n.label}</a>
        ))}
      </div>

      <div className="toolbar">
        <span>{items.length} {items.length === 1 ? 'product' : 'products'}</span>
        <label className="search">
          <Icon name="search" size={16} />
          <input
            type="search"
            placeholder="Search this collection"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {items.length ? (
        <ProductGrid products={items} spacing="padded" />
      ) : (
        <EmptyState title="Nothing found" text="Try a different search, or browse the full collection.">
          <a href={to.shop('all')} className="btn btn-dark">View All Products</a>
        </EmptyState>
      )}
    </>
  )
}

export default Collection
