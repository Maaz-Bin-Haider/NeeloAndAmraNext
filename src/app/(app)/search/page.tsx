'use client'

import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useSearchParams, useRouter } from 'next/navigation'

/* ─── Product data ──────────────────────────────────────────── */

interface Product {
  id: number
  slug: string
  name: string
  fabric: string
  price: number
  salePrice?: number
  sale?: boolean
  isNew?: boolean
  category: string
  bg: string
  keywords: string[]
}

const PRODUCTS: Product[] = [
  { id:  1, slug: 'embroidered-lawn-dupatta-set',    name: 'Embroidered Lawn Dupatta Set',  fabric: 'Lawn · 3-Piece',        price: 4200,                  category: 'Women',        bg: '#EDE6D9', isNew: true, keywords: ['lawn','embroidered','dupatta','3 piece','women','summer'] },
  { id:  2, slug: 'printed-silk-kurta-palazzo',      name: 'Printed Silk Kurta Palazzo',    fabric: 'Silk · Stitched',       price: 6800,                  category: 'Women',        bg: '#E4DAC9',             keywords: ['silk','kurta','palazzo','printed','women'] },
  { id:  3, slug: 'organza-formal-3-piece',          name: 'Organza Formal 3-Piece Set',    fabric: 'Organza · 3-Piece',     price: 9200,                  category: 'Women',        bg: '#D8CCB8', isNew: true, keywords: ['organza','formal','3 piece','women','wedding'] },
  { id:  4, slug: 'linen-casual-shirt',              name: 'Linen Casual Shirt',            fabric: 'Linen · Stitched',      price: 2800, salePrice: 1950, sale: true, category: 'Women',        bg: '#CCBFA8',             keywords: ['linen','casual','shirt','women','everyday'] },
  { id:  5, slug: 'embroidered-chiffon-dupatta',     name: 'Embroidered Chiffon Dupatta',   fabric: 'Chiffon · Dupatta',     price: 3200,                  category: 'Women',        bg: '#EDE6D9',             keywords: ['chiffon','dupatta','embroidered','women'] },
  { id:  6, slug: 'luxury-pret-formal-gown',         name: 'Luxury Pret Formal Gown',       fabric: 'Net · Stitched',        price: 12500,                 category: 'Women',        bg: '#D8CCB8', isNew: true, keywords: ['net','gown','formal','luxury','women','wedding'] },
  { id:  7, slug: 'summer-lawn-kurta',               name: 'Summer Lawn Kurta',             fabric: 'Lawn · Stitched',       price: 2900, salePrice: 2030, sale: true, category: 'Women',        bg: '#E4DAC9',             keywords: ['lawn','kurta','summer','women','casual'] },
  { id:  8, slug: 'embroidered-velvet-shawl',        name: 'Embroidered Velvet Shawl',      fabric: 'Velvet · Dupatta',      price: 5500,                  category: 'Women',        bg: '#EDE6D9',             keywords: ['velvet','shawl','dupatta','embroidered','winter','women'] },
  { id:  9, slug: 'printed-chiffon-kurta',           name: 'Printed Chiffon Kurta',         fabric: 'Chiffon · Stitched',    price: 3800,                  category: 'Ready to Wear',bg: '#E4DAC9',             keywords: ['chiffon','kurta','printed','pret','ready to wear'] },
  { id: 10, slug: 'embroidered-khaddar-top',         name: 'Embroidered Khaddar Top',       fabric: 'Khaddar · Stitched',    price: 4500, salePrice: 3150, sale: true, category: 'Ready to Wear',bg: '#D8CCB8',             keywords: ['khaddar','top','embroidered','winter','pret','ready to wear'] },
  { id: 11, slug: 'floral-lawn-kurti',               name: 'Floral Lawn Kurti',             fabric: 'Lawn · Stitched',       price: 2600,                  category: 'Ready to Wear',bg: '#CCBFA8', isNew: true, keywords: ['lawn','kurti','floral','pret','ready to wear','casual'] },
  { id: 12, slug: 'khaddar-casual-set',              name: 'Khaddar Casual Set',            fabric: 'Khaddar · Stitched',    price: 3200,                  category: 'Ready to Wear',bg: '#EDE6D9',             keywords: ['khaddar','casual','set','winter','pret','ready to wear'] },
  { id: 13, slug: 'block-print-cotton-suit',         name: 'Block Print Cotton Suit',       fabric: 'Cotton · Unstitched',   price: 5500, salePrice: 3850, sale: true, category: 'Unstitched',   bg: '#D8CCB8',             keywords: ['cotton','block print','unstitched','suit'] },
  { id: 14, slug: 'embroidered-lawn-suit',           name: 'Embroidered Lawn Suit',         fabric: 'Lawn · Unstitched',     price: 4800,                  category: 'Unstitched',   bg: '#EDE6D9', isNew: true, keywords: ['lawn','embroidered','unstitched','suit'] },
  { id: 15, slug: 'jacquard-winter-suit',            name: 'Jacquard Winter Suit',          fabric: 'Jacquard · Unstitched', price: 7200,                  category: 'Unstitched',   bg: '#E4DAC9',             keywords: ['jacquard','winter','unstitched','suit'] },
  { id: 16, slug: 'digital-print-silk-suit',         name: 'Digital Print Silk Suit',       fabric: 'Silk · Unstitched',     price: 8500, salePrice: 5950, sale: true, category: 'Unstitched',   bg: '#CCBFA8',             keywords: ['silk','digital print','unstitched','suit','formal'] },
  { id: 17, slug: 'floral-frock-dupatta',            name: 'Floral Frock with Dupatta',     fabric: 'Lawn · Stitched',       price: 2200,                  category: 'Kids',         bg: '#EDE6D9', isNew: true, keywords: ['kids','frock','dupatta','lawn','floral','girls'] },
  { id: 18, slug: 'kids-embroidered-shalwar-kameez', name: 'Embroidered Shalwar Kameez',   fabric: 'Cotton · Stitched',     price: 1800,                  category: 'Kids',         bg: '#E4DAC9',             keywords: ['kids','shalwar','kameez','embroidered','cotton','eid'] },
  { id: 19, slug: 'party-wear-gharara-set',          name: 'Party Wear Gharara Set',        fabric: 'Chiffon · Stitched',    price: 3500, salePrice: 2450, sale: true, category: 'Kids',         bg: '#D8CCB8',             keywords: ['kids','gharara','party','chiffon','girls','eid'] },
  { id: 20, slug: 'kids-summer-cotton-kurti',        name: 'Summer Cotton Kurti',           fabric: 'Cotton · Stitched',     price: 1400,                  category: 'Kids',         bg: '#CCBFA8',             keywords: ['kids','kurti','cotton','summer','casual'] },
]

/* ─── Suggestions shown before the user types ───────────────── */

const POPULAR = ['Lawn suit', 'Silk kurta', 'Embroidered dupatta', 'Kids eid', 'Unstitched', 'Formal gown']

/* ─── Helpers ───────────────────────────────────────────────── */

function searchProducts(q: string): Product[] {
  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return PRODUCTS.filter((p) => {
    const haystack = [p.name, p.fabric, p.category, ...p.keywords].join(' ').toLowerCase()
    return terms.every((t) => haystack.includes(t))
  })
}

/* ─── Product card ──────────────────────────────────────────── */

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block"
      style={{ backgroundColor: 'var(--brand-card)', textDecoration: 'none' }}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '2/3', backgroundColor: product.bg }}>
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg, var(--brand-ink) 0px, var(--brand-ink) 1px,
              transparent 1px, transparent 20px
            )`,
          }}
        />
        <div
          className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-[0.05]"
          style={{ backgroundColor: 'var(--brand-ink)' }}
        />
        {product.sale && (
          <div className="absolute top-2 left-2 z-10" style={{ backgroundColor: 'var(--brand-sale)', color: '#fff', fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 6px' }}>
            Sale
          </div>
        )}
        {product.isNew && !product.sale && (
          <div className="absolute top-2 right-2 z-10" style={{ backgroundColor: 'var(--brand-ink)', color: 'var(--brand-on-dark)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 6px' }}>
            New
          </div>
        )}
      </div>
      <div className="p-3 pt-[10px]">
        <p style={{ fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-muted)', marginBottom: '4px' }}>
          {product.fabric}
        </p>
        <p style={{ fontSize: '12px', color: 'var(--brand-ink)', lineHeight: 1.4, marginBottom: '6px' }}>
          {product.name}
        </p>
        <div className="flex items-baseline gap-2 flex-wrap">
          {product.sale ? (
            <>
              <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--brand-sale)' }}>PKR {product.salePrice!.toLocaleString()}</span>
              <span style={{ fontSize: '11px', color: 'var(--brand-muted)', textDecoration: 'line-through' }}>PKR {product.price.toLocaleString()}</span>
            </>
          ) : (
            <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--brand-ink)' }}>PKR {product.price.toLocaleString()}</span>
          )}
        </div>
      </div>
    </Link>
  )
}

/* ─── Page ──────────────────────────────────────────────────── */

export default function SearchPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [query, setQuery] = useState(searchParams?.get('q') ?? '')
  const [committed, setCommitted] = useState(searchParams?.get('q') ?? '')

  const results = searchProducts(committed)
  const hasQuery = committed.trim().length > 0

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim()
    setCommitted(q)
    if (q) router.replace(`/search?q=${encodeURIComponent(q)}`, { scroll: false })
    else router.replace('/search', { scroll: false })
  }

  function handleClear() {
    setQuery('')
    setCommitted('')
    router.replace('/search', { scroll: false })
    inputRef.current?.focus()
  }

  function handleSuggestion(term: string) {
    setQuery(term)
    setCommitted(term)
    router.replace(`/search?q=${encodeURIComponent(term)}`, { scroll: false })
  }

  return (
    <div style={{ backgroundColor: 'var(--brand-page)', minHeight: '70vh' }}>

      {/* Search bar */}
      <div style={{ borderBottom: '1px solid var(--brand-border)', backgroundColor: 'var(--brand-card)' }}>
        <div className="container py-5">
          <form onSubmit={handleSubmit}>
            <div
              className="flex items-center gap-3"
              style={{ border: '1px solid var(--brand-border-md)', height: '52px', paddingInline: '16px' }}
            >
              <Search size={16} strokeWidth={1.5} style={{ color: 'var(--brand-muted)', flexShrink: 0 }} />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for products, fabrics, occasions…"
                autoComplete="off"
                className="flex-1 bg-transparent outline-none"
                style={{ fontSize: '13px', color: 'var(--brand-ink)', border: 'none', letterSpacing: '0.02em' }}
              />
              {query && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear search"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--brand-muted)', display: 'flex', alignItems: 'center', flexShrink: 0 }}
                >
                  <X size={15} strokeWidth={1.5} />
                </button>
              )}
              <button
                type="submit"
                style={{
                  flexShrink: 0,
                  height: '36px',
                  padding: '0 18px',
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--brand-on-dark)',
                  backgroundColor: 'var(--brand-ink)',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="container py-8 pb-20">

        {/* ── No query yet: show popular searches ── */}
        {!hasQuery && (
          <div className="flex flex-col gap-6">
            <p style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-ink)' }}>
              Popular Searches
            </p>
            <div className="flex flex-wrap gap-2">
              {POPULAR.map((term) => (
                <button
                  key={term}
                  onClick={() => handleSuggestion(term)}
                  style={{
                    fontSize: '12px',
                    letterSpacing: '0.04em',
                    color: 'var(--brand-ink)',
                    backgroundColor: 'transparent',
                    border: '1px solid var(--brand-border-md)',
                    padding: '8px 16px',
                    cursor: 'pointer',
                    transition: 'all 150ms ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--brand-surface)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
                >
                  {term}
                </button>
              ))}
            </div>

            <div style={{ height: '1px', backgroundColor: 'var(--brand-border)', marginTop: '8px' }} />

            <p style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-ink)' }}>
              Browse by Category
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px" style={{ backgroundColor: 'var(--brand-border)' }}>
              {[
                { label: 'Women',        href: '/shop/women',        bg: '#EDE6D9' },
                { label: 'Kids',         href: '/shop/kids',         bg: '#E4DAC9' },
                { label: 'Unstitched',   href: '/shop/unstitched',   bg: '#D8CCB8' },
                { label: 'Ready to Wear',href: '/shop/ready-to-wear',bg: '#CCBFA8' },
              ].map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="group flex items-end"
                  style={{ backgroundColor: cat.bg, aspectRatio: '3/2', textDecoration: 'none', padding: '16px', position: 'relative' }}
                >
                  <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                      backgroundImage: `repeating-linear-gradient(
                        45deg, var(--brand-ink) 0px, var(--brand-ink) 1px,
                        transparent 1px, transparent 20px
                      )`,
                    }}
                  />
                  <span style={{ fontSize: '12px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--brand-ink)', position: 'relative', zIndex: 1 }}>
                    {cat.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ── Has query ── */}
        {hasQuery && (
          <>
            <p style={{ fontSize: '11px', color: 'var(--brand-muted)', letterSpacing: '0.06em', marginBottom: '20px' }}>
              {results.length === 0
                ? `No results for "${committed}"`
                : `${results.length} result${results.length === 1 ? '' : 's'} for "${committed}"`}
            </p>

            {results.length === 0 ? (
              /* ── Empty state ── */
              <div className="flex flex-col items-center gap-5 py-16">
                <Search size={32} strokeWidth={1} style={{ color: 'var(--brand-border-md)' }} />
                <div className="text-center flex flex-col gap-2">
                  <p style={{ fontSize: '14px', color: 'var(--brand-ink)', letterSpacing: '0.04em' }}>
                    We couldn't find anything matching that search.
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--brand-muted)', lineHeight: 1.6 }}>
                    Try a different term, or browse a category below.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-2 mt-2">
                  {POPULAR.map((term) => (
                    <button
                      key={term}
                      onClick={() => handleSuggestion(term)}
                      style={{ fontSize: '11px', letterSpacing: '0.08em', color: 'var(--brand-ink)', backgroundColor: 'transparent', border: '1px solid var(--brand-border-md)', padding: '7px 14px', cursor: 'pointer' }}
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* ── Results grid ── */
              <div
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px"
                style={{ backgroundColor: 'var(--brand-border)' }}
              >
                {results.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </>
        )}
      </div>

    </div>
  )
}
