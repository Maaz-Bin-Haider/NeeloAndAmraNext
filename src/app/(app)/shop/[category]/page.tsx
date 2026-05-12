'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { ChevronRight, ChevronDown } from 'lucide-react'
import { useParams, notFound } from 'next/navigation'

/* ─── Types ─────────────────────────────────────────────────── */

type CategorySlug = 'women' | 'kids' | 'unstitched' | 'ready-to-wear'
type SortKey = 'newest' | 'price-asc' | 'price-desc' | 'sale'

interface Product {
  id: number
  slug: string
  name: string
  fabric: string
  price: number
  salePrice?: number
  sale?: boolean
  isNew?: boolean
  category: 'Women' | 'Kids' | 'Unstitched' | 'Pret'
  bg: string
}

/* ─── Category meta ─────────────────────────────────────────── */

const CATEGORY_META: Record<CategorySlug, { label: string; headline: string; sub: string }> = {
  women: {
    label: 'Women',
    headline: 'Women\'s Collection',
    sub: 'Timeless silhouettes crafted for every occasion.',
  },
  kids: {
    label: 'Kids',
    headline: 'Kids\' Collection',
    sub: 'Playful, comfortable, and beautifully made for little ones.',
  },
  unstitched: {
    label: 'Unstitched',
    headline: 'Unstitched Fabrics',
    sub: 'Premium fabrics, tailored exactly as you envision.',
  },
  'ready-to-wear': {
    label: 'Ready to Wear',
    headline: 'Ready to Wear Collection',
    sub: 'Effortlessly styled pieces, ready the moment you put them on.',
  },
}

const SORT_OPTIONS: { label: string; value: SortKey }[] = [
  { label: 'Newest',             value: 'newest'     },
  { label: 'Price: Low to High', value: 'price-asc'  },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Sale',               value: 'sale'       },
]

/* ─── Products ──────────────────────────────────────────────── */

const PRODUCTS: Product[] = [
  { id:  1, slug: 'embroidered-lawn-dupatta-set',    name: 'Embroidered Lawn Dupatta Set',  fabric: 'Lawn · 3-Piece',        price: 4200,                  category: 'Women',      bg: '#EDE6D9', isNew: true },
  { id:  2, slug: 'printed-silk-kurta-palazzo',      name: 'Printed Silk Kurta Palazzo',    fabric: 'Silk · Stitched',       price: 6800,                  category: 'Women',      bg: '#E4DAC9'              },
  { id:  3, slug: 'organza-formal-3-piece',          name: 'Organza Formal 3-Piece Set',    fabric: 'Organza · 3-Piece',     price: 9200,                  category: 'Women',      bg: '#D8CCB8', isNew: true },
  { id:  4, slug: 'linen-casual-shirt',              name: 'Linen Casual Shirt',            fabric: 'Linen · Stitched',      price: 2800, salePrice: 1950, sale: true, category: 'Women',      bg: '#CCBFA8'              },
  { id:  5, slug: 'embroidered-chiffon-dupatta',     name: 'Embroidered Chiffon Dupatta',   fabric: 'Chiffon · Dupatta',     price: 3200,                  category: 'Women',      bg: '#EDE6D9'              },
  { id:  6, slug: 'luxury-pret-formal-gown',         name: 'Luxury Pret Formal Gown',       fabric: 'Net · Stitched',        price: 12500,                 category: 'Women',      bg: '#D8CCB8', isNew: true },
  { id:  7, slug: 'summer-lawn-kurta',               name: 'Summer Lawn Kurta',             fabric: 'Lawn · Stitched',       price: 2900, salePrice: 2030, sale: true, category: 'Women',      bg: '#E4DAC9'              },
  { id:  8, slug: 'embroidered-velvet-shawl',        name: 'Embroidered Velvet Shawl',      fabric: 'Velvet · Dupatta',      price: 5500,                  category: 'Women',      bg: '#EDE6D9'              },
  { id:  9, slug: 'printed-chiffon-kurta',           name: 'Printed Chiffon Kurta',         fabric: 'Chiffon · Stitched',    price: 3800,                  category: 'Ready to Wear',       bg: '#E4DAC9'              },
  { id: 10, slug: 'embroidered-khaddar-top',         name: 'Embroidered Khaddar Top',       fabric: 'Khaddar · Stitched',    price: 4500, salePrice: 3150, sale: true, category: 'Ready to Wear',       bg: '#D8CCB8'              },
  { id: 11, slug: 'floral-lawn-kurti',               name: 'Floral Lawn Kurti',             fabric: 'Lawn · Stitched',       price: 2600,                  category: 'Ready to Wear',       bg: '#CCBFA8', isNew: true },
  { id: 12, slug: 'khaddar-casual-set',              name: 'Khaddar Casual Set',            fabric: 'Khaddar · Stitched',    price: 3200,                  category: 'Ready to Wear',       bg: '#EDE6D9'              },
  { id: 13, slug: 'block-print-cotton-suit',         name: 'Block Print Cotton Suit',       fabric: 'Cotton · Unstitched',   price: 5500, salePrice: 3850, sale: true, category: 'Unstitched', bg: '#D8CCB8'              },
  { id: 14, slug: 'embroidered-lawn-suit',           name: 'Embroidered Lawn Suit',         fabric: 'Lawn · Unstitched',     price: 4800,                  category: 'Unstitched', bg: '#EDE6D9', isNew: true },
  { id: 15, slug: 'jacquard-winter-suit',            name: 'Jacquard Winter Suit',          fabric: 'Jacquard · Unstitched', price: 7200,                  category: 'Unstitched', bg: '#E4DAC9'              },
  { id: 16, slug: 'digital-print-silk-suit',         name: 'Digital Print Silk Suit',       fabric: 'Silk · Unstitched',     price: 8500, salePrice: 5950, sale: true, category: 'Unstitched', bg: '#CCBFA8'              },
  { id: 17, slug: 'floral-frock-dupatta',            name: 'Floral Frock with Dupatta',     fabric: 'Lawn · Stitched',       price: 2200,                  category: 'Kids',       bg: '#EDE6D9', isNew: true },
  { id: 18, slug: 'kids-embroidered-shalwar-kameez', name: 'Embroidered Shalwar Kameez',   fabric: 'Cotton · Stitched',     price: 1800,                  category: 'Kids',       bg: '#E4DAC9'              },
  { id: 19, slug: 'party-wear-gharara-set',          name: 'Party Wear Gharara Set',        fabric: 'Chiffon · Stitched',    price: 3500, salePrice: 2450, sale: true, category: 'Kids',       bg: '#D8CCB8'              },
  { id: 20, slug: 'kids-summer-cotton-kurti',        name: 'Summer Cotton Kurti',           fabric: 'Cotton · Stitched',     price: 1400,                  category: 'Kids',       bg: '#CCBFA8'              },
]

const PAGE_SIZE = 12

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
          <div
            className="absolute top-2 left-2 z-10"
            style={{ backgroundColor: 'var(--brand-sale)', color: '#fff', fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 6px' }}
          >
            Sale
          </div>
        )}
        {product.isNew && !product.sale && (
          <div
            className="absolute top-2 right-2 z-10"
            style={{ backgroundColor: 'var(--brand-ink)', color: 'var(--brand-on-dark)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 6px' }}
          >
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
              <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--brand-sale)' }}>
                PKR {product.salePrice!.toLocaleString()}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--brand-muted)', textDecoration: 'line-through' }}>
                PKR {product.price.toLocaleString()}
              </span>
            </>
          ) : (
            <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--brand-ink)' }}>
              PKR {product.price.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

/* ─── Page ──────────────────────────────────────────────────── */

export default function CategoryPage() {
  const params = useParams()
  const rawSlug = params?.category as string
  const categorySlug = rawSlug?.toLowerCase() as CategorySlug

  const meta = CATEGORY_META[categorySlug]
  if (!meta) return notFound()

  return <CategoryPageContent categorySlug={categorySlug} meta={meta} />
}

function CategoryPageContent({
  categorySlug,
  meta,
}: {
  categorySlug: CategorySlug
  meta: { label: string; headline: string; sub: string }
}) {
  const [sort, setSort] = useState<SortKey>('newest')
  const [visible, setVisible] = useState(PAGE_SIZE)

  const categoryLabel = meta.label as Product['category']

  let filtered = PRODUCTS.filter((p) => {
    if (sort === 'sale') return p.sale && p.category === categoryLabel
    return p.category === categoryLabel
  })
  if (sort === 'price-asc')  filtered = [...filtered].sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price))
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price))

  const shown   = filtered.slice(0, visible)
  const hasMore = visible < filtered.length

  const OTHER_CATEGORIES = (['women', 'kids', 'unstitched', 'ready-to-wear'] as CategorySlug[]).filter(
    (c) => c !== categorySlug,
  )

  return (
    <div style={{ backgroundColor: 'var(--brand-page)', minHeight: '60vh' }}>

      {/* Breadcrumb */}
      <div style={{ borderBottom: '1px solid var(--brand-border)' }}>
        <div className="container py-[14px]">
          <div className="flex items-center gap-[6px]" style={{ fontSize: '11px', letterSpacing: '0.06em' }}>
            <Link href="/" style={{ color: 'var(--brand-muted)', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={10} strokeWidth={1.5} style={{ color: 'var(--brand-muted)' }} />
            <Link href="/shop" style={{ color: 'var(--brand-muted)', textDecoration: 'none' }}>Shop</Link>
            <ChevronRight size={10} strokeWidth={1.5} style={{ color: 'var(--brand-muted)' }} />
            <span style={{ color: 'var(--brand-ink)' }}>{meta.label}</span>
          </div>
        </div>
      </div>

      {/* Category hero banner */}
      <div
        className="w-full"
        style={{ backgroundColor: 'var(--brand-surface)', borderBottom: '1px solid var(--brand-border)' }}
      >
        <div className="container py-10 md:py-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brand-gold)', marginBottom: '10px' }}>
                Neelo &amp; Amra
              </p>
              <h1 style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 400, color: 'var(--brand-ink)', lineHeight: 1.2, marginBottom: '10px' }}>
                {meta.headline}
              </h1>
              <p style={{ fontSize: '13px', color: 'var(--brand-secondary)', lineHeight: 1.6, maxWidth: '420px' }}>
                {meta.sub}
              </p>
            </div>
            {/* Other category links */}
            <div className="flex flex-wrap gap-2">
              {OTHER_CATEGORIES.map((c) => (
                <Link
                  key={c}
                  href={`/shop/${c}`}
                  style={{
                    fontSize: '11px',
                    fontWeight: 400,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--brand-secondary)',
                    textDecoration: 'none',
                    padding: '8px 16px',
                    border: '1px solid var(--brand-border-md)',
                    borderRadius: '6px',
                    transition: 'all 150ms ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--brand-ink)'; e.currentTarget.style.borderColor = 'var(--brand-ink)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--brand-secondary)'; e.currentTarget.style.borderColor = 'var(--brand-border-md)' }}
                >
                  {CATEGORY_META[c].label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sort bar */}
      <div
        className="sticky z-40 w-full"
        style={{ top: '56px', backgroundColor: 'var(--brand-page)', borderBottom: '1px solid var(--brand-border)' }}
      >
        <div className="container">
          <div className="flex items-center justify-between" style={{ height: '48px' }}>
            <p style={{ fontSize: '11px', color: 'var(--brand-muted)', letterSpacing: '0.06em' }}>
              {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
            </p>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span style={{ fontSize: '11px', color: 'var(--brand-muted)', letterSpacing: '0.06em' }}>Sort</span>
              <div className="relative flex items-center">
                <select
                  value={sort}
                  onChange={(e) => { setSort(e.target.value as SortKey); setVisible(PAGE_SIZE) }}
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.06em',
                    color: 'var(--brand-ink)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    outline: 'none',
                    paddingRight: '18px',
                    appearance: 'none',
                    WebkitAppearance: 'none',
                  }}
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <ChevronDown size={10} strokeWidth={1.5} className="pointer-events-none absolute right-0" style={{ color: 'var(--brand-ink)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product grid */}
      <div className="container pb-20 pt-6">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-5">
            <p style={{ fontSize: '13px', color: 'var(--brand-muted)', letterSpacing: '0.06em' }}>
              No sale items in this category right now.
            </p>
            <button
              onClick={() => setSort('newest')}
              style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--brand-ink)', background: 'none', border: '1px solid var(--brand-border-md)', padding: '10px 28px', cursor: 'pointer', borderRadius: '6px' }}
            >
              View all
            </button>
          </div>
        ) : (
          <>
            <div
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px"
              style={{ backgroundColor: 'var(--brand-border)' }}
            >
              {shown.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>

            {/* Load more / end */}
            <div className="flex flex-col items-center gap-3 mt-14">
              {hasMore ? (
                <>
                  <p style={{ fontSize: '11px', color: 'var(--brand-muted)', letterSpacing: '0.06em' }}>
                    Showing {shown.length} of {filtered.length} products
                  </p>
                  <button
                    onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    className="transition-colors duration-150"
                    style={{ height: '48px', padding: '0 48px', fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-ink)', backgroundColor: 'transparent', border: '1px solid var(--brand-border-md)', cursor: 'pointer', borderRadius: '6px' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--brand-ink)'; e.currentTarget.style.color = 'var(--brand-on-dark)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--brand-ink)' }}
                  >
                    Load More
                  </button>
                </>
              ) : (
                <p style={{ fontSize: '11px', color: 'var(--brand-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  You&apos;ve seen everything
                </p>
              )}
            </div>
          </>
        )}
      </div>

    </div>
  )
}
