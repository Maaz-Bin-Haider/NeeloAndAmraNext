'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { ChevronRight, Minus, Plus, ChevronDown } from 'lucide-react'
import { notFound, useParams } from 'next/navigation'

/* ─── Shared product data (mirrors shop page) ───────────────── */

type Category = 'Women' | 'Kids' | 'Unstitched' | 'Ready to Wear'

interface Product {
  id: number
  slug: string
  name: string
  fabric: string
  price: number
  salePrice?: number
  sale?: boolean
  isNew?: boolean
  category: Category
  bg: string
  description?: string
  details?: string[]
  sizes?: string[]
}

const PRODUCTS: Product[] = [
  {
    id: 1, slug: 'embroidered-lawn-dupatta-set',
    name: 'Embroidered Lawn Dupatta Set', fabric: 'Lawn · 3-Piece',
    price: 4200, category: 'Women', bg: '#EDE6D9', isNew: true,
    description: 'A beautifully crafted 3-piece lawn set featuring intricate floral embroidery on the shirt border and dupatta. Perfect for summer occasions, this ensemble combines comfort with elegance.',
    details: ['Fabric: Premium lawn (shirt & dupatta), cambric (trouser)', 'Embroidery: Thread work on shirt front, borders & dupatta pallu', 'Includes: Embroidered shirt, plain trouser fabric, chiffon dupatta', 'Wash care: Hand wash separately in cold water', 'Disclaimer: Colour may slightly vary due to photographic lighting'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 2, slug: 'printed-silk-kurta-palazzo',
    name: 'Printed Silk Kurta Palazzo', fabric: 'Silk · Stitched',
    price: 6800, category: 'Women', bg: '#E4DAC9',
    description: 'Luxurious silk kurta paired with wide-leg palazzo trousers. The all-over digital print adds a contemporary touch to this classic silhouette.',
    details: ['Fabric: Pure silk kurta, crepe palazzo', 'Print: Digital all-over floral print', 'Stitching: Ready to wear, standard sizes', 'Wash care: Dry clean recommended', 'Ornamentation: Embellished neckline'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 3, slug: 'organza-formal-3-piece',
    name: 'Organza Formal 3-Piece Set', fabric: 'Organza · 3-Piece',
    price: 9200, category: 'Women', bg: '#D8CCB8', isNew: true,
    description: 'An exquisite formal ensemble crafted in fine organza with heavy embroidered detailing. Ideal for weddings, formal dinners, and special occasions.',
    details: ['Fabric: Organza shirt, raw silk trouser, chiffon dupatta', 'Embroidery: Heavy thread & sequence work', 'Includes: 3-piece unstitched suit', 'Wash care: Dry clean only', 'Availability: Limited stock'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 4, slug: 'linen-casual-shirt',
    name: 'Linen Casual Shirt', fabric: 'Linen · Stitched',
    price: 2800, salePrice: 1950, sale: true, category: 'Women', bg: '#CCBFA8',
    description: 'A relaxed linen shirt perfect for everyday wear. Minimalist in design with subtle texture, this piece effortlessly transitions from day to evening.',
    details: ['Fabric: 100% linen', 'Style: Straight cut, V-neckline', 'Length: Hip-length kurta', 'Wash care: Machine wash cold, gentle cycle', 'Colour: Warm ivory'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 5, slug: 'embroidered-chiffon-dupatta',
    name: 'Embroidered Chiffon Dupatta', fabric: 'Chiffon · Dupatta',
    price: 3200, category: 'Women', bg: '#EDE6D9',
    description: 'A statement dupatta in fine chiffon with delicate embroidery across the pallu and scattered motifs throughout. Versatile enough to elevate any ensemble.',
    details: ['Fabric: Pure chiffon', 'Embroidery: Thread & zari work on pallu', 'Size: 2.5 metres', 'Wash care: Dry clean recommended', 'Colour: Ivory with gold thread'],
    sizes: ['One Size'],
  },
  {
    id: 6, slug: 'luxury-pret-formal-gown',
    name: 'Luxury Pret Formal Gown', fabric: 'Net · Stitched',
    price: 12500, category: 'Women', bg: '#D8CCB8', isNew: true,
    description: 'An opulent formal gown in layered net with heavy embellishment. Designed for grand occasions, this piece commands attention with its graceful silhouette.',
    details: ['Fabric: Net over lining, raw silk inner', 'Embellishment: Sequence & crystal work throughout', 'Silhouette: Floor-length A-line gown', 'Wash care: Dry clean only', 'Sizing: True to size'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 7, slug: 'summer-lawn-kurta',
    name: 'Summer Lawn Kurta', fabric: 'Lawn · Stitched',
    price: 2900, salePrice: 2030, sale: true, category: 'Women', bg: '#E4DAC9',
    description: 'Lightweight and breathable, this summer kurta in fine lawn fabric features a delicate printed motif. The relaxed fit makes it ideal for warmer months.',
    details: ['Fabric: Fine lawn', 'Print: Block-style floral print', 'Style: A-line kurta', 'Wash care: Machine wash cold', 'Length: Knee-length'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 8, slug: 'embroidered-velvet-shawl',
    name: 'Embroidered Velvet Shawl', fabric: 'Velvet · Dupatta',
    price: 5500, category: 'Women', bg: '#EDE6D9',
    description: 'A luxurious velvet shawl with intricate embroidery, perfect for winter formal occasions. The rich fabric and detailed craftsmanship make this an heirloom-worthy piece.',
    details: ['Fabric: Premium velvet', 'Embroidery: Zari & thread work', 'Size: 100 × 200 cm', 'Wash care: Dry clean only', 'Weight: Medium weight'],
    sizes: ['One Size'],
  },
  {
    id: 9, slug: 'printed-chiffon-kurta',
    name: 'Printed Chiffon Kurta', fabric: 'Chiffon · Stitched',
    price: 3800, category: 'Ready to Wear', bg: '#E4DAC9',
    description: 'A flowing chiffon kurta with an all-over digital print. The lightweight fabric drapes beautifully, making this perfect for semi-formal occasions.',
    details: ['Fabric: Printed chiffon', 'Style: Flared hem kurta', 'Lining: Attached slip included', 'Wash care: Hand wash or dry clean', 'Neckline: Round with embellished detail'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 10, slug: 'embroidered-khaddar-top',
    name: 'Embroidered Khaddar Top', fabric: 'Khaddar · Stitched',
    price: 4500, salePrice: 3150, sale: true, category: 'Ready to Wear', bg: '#D8CCB8',
    description: 'A warm khaddar top with beautiful embroidery at the neckline and cuffs. Perfect for winter layering, this piece balances warmth with elegance.',
    details: ['Fabric: Fine khaddar', 'Embroidery: Thread work at neckline & cuffs', 'Style: Straight cut long top', 'Wash care: Hand wash cold', 'Season: Autumn/Winter'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 11, slug: 'floral-lawn-kurti',
    name: 'Floral Lawn Kurti', fabric: 'Lawn · Stitched',
    price: 2600, category: 'Ready to Wear', bg: '#CCBFA8', isNew: true,
    description: 'A cheerful floral kurti in soft lawn, designed for everyday comfort. The vibrant print and easy silhouette make this a wardrobe staple.',
    details: ['Fabric: Fine lawn', 'Print: All-over floral digital print', 'Style: Casual kurti', 'Wash care: Machine wash', 'Length: Hip-length'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 12, slug: 'khaddar-casual-set',
    name: 'Khaddar Casual Set', fabric: 'Khaddar · Stitched',
    price: 3200, category: 'Ready to Wear', bg: '#EDE6D9',
    description: 'A comfortable 2-piece khaddar set for casual winter days. The coordinated shirt and trouser in warm fabric make dressing effortless.',
    details: ['Fabric: Soft khaddar (shirt & trouser)', 'Style: Relaxed fit 2-piece set', 'Colour: Warm neutral tones', 'Wash care: Machine wash cold, gentle', 'Stitching: Ready to wear'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 13, slug: 'block-print-cotton-suit',
    name: 'Block Print Cotton Suit', fabric: 'Cotton · Unstitched',
    price: 5500, salePrice: 3850, sale: true, category: 'Unstitched', bg: '#D8CCB8',
    description: 'A classic 3-piece unstitched suit in hand block-printed cotton. Traditional craftsmanship meets contemporary colour palette in this versatile ensemble.',
    details: ['Fabric: Hand block-printed cotton (shirt), plain cotton (trouser), chiffon (dupatta)', 'Print: Hand block-print', 'Metres: Shirt 3m, Trouser 2.5m, Dupatta 2.5m', 'Wash care: Hand wash separately', 'Origin: Artisan-crafted in Pakistan'],
    sizes: ['Unstitched'],
  },
  {
    id: 14, slug: 'embroidered-lawn-suit',
    name: 'Embroidered Lawn Suit', fabric: 'Lawn · Unstitched',
    price: 4800, category: 'Unstitched', bg: '#EDE6D9', isNew: true,
    description: 'A 3-piece unstitched lawn suit featuring intricate embroidery. The fine fabric and detailed needlework make this a perfect canvas for custom tailoring.',
    details: ['Fabric: Embroidered lawn (shirt), cambric (trouser), chiffon (dupatta)', 'Embroidery: Thread work on shirt front & borders', 'Metres: Shirt 3.5m, Trouser 2.5m, Dupatta 2.5m', 'Wash care: Hand wash cold', 'Customisation: Recommended tailor stitching'],
    sizes: ['Unstitched'],
  },
  {
    id: 15, slug: 'jacquard-winter-suit',
    name: 'Jacquard Winter Suit', fabric: 'Jacquard · Unstitched',
    price: 7200, category: 'Unstitched', bg: '#E4DAC9',
    description: 'A rich jacquard suit for the winter season. The self-woven texture adds dimension and warmth while maintaining an elegant appearance.',
    details: ['Fabric: Jacquard (shirt & trouser), pashmina (shawl)', 'Weave: Self-woven geometric jacquard', 'Metres: Shirt 3m, Trouser 2.5m, Shawl 2.5m', 'Wash care: Dry clean recommended', 'Season: Winter'],
    sizes: ['Unstitched'],
  },
  {
    id: 16, slug: 'digital-print-silk-suit',
    name: 'Digital Print Silk Suit', fabric: 'Silk · Unstitched',
    price: 8500, salePrice: 5950, sale: true, category: 'Unstitched', bg: '#CCBFA8',
    description: 'An opulent unstitched silk suit with vibrant digital print. The lustrous fabric catches light beautifully and is perfect for formal occasions when custom-tailored.',
    details: ['Fabric: Digital print silk (shirt), raw silk (trouser), chiffon (dupatta)', 'Print: High-definition digital print', 'Metres: Shirt 3m, Trouser 2.5m, Dupatta 2.5m', 'Wash care: Dry clean only', 'Occasion: Formal / semi-formal'],
    sizes: ['Unstitched'],
  },
  {
    id: 17, slug: 'floral-frock-dupatta',
    name: 'Floral Frock with Dupatta', fabric: 'Lawn · Stitched',
    price: 2200, category: 'Kids', bg: '#EDE6D9', isNew: true,
    description: 'An adorable floral frock with matching dupatta for little girls. Soft lawn fabric ensures all-day comfort while the pretty print keeps it festive.',
    details: ['Fabric: Fine lawn', 'Print: Floral digital print', 'Includes: Frock & matching dupatta', 'Wash care: Machine wash cold', 'Age: 3–12 years (size chart available)'],
    sizes: ['3–4Y', '5–6Y', '7–8Y', '9–10Y', '11–12Y'],
  },
  {
    id: 18, slug: 'kids-embroidered-shalwar-kameez',
    name: 'Embroidered Shalwar Kameez', fabric: 'Cotton · Stitched',
    price: 1800, category: 'Kids', bg: '#E4DAC9',
    description: 'A traditional shalwar kameez for kids with delicate embroidery. Ideal for Eid, weddings, and family occasions — comfortable enough for little ones to move freely.',
    details: ['Fabric: Cotton (shirt), cambric (shalwar)', 'Embroidery: Thread work on neckline', 'Includes: Shirt & shalwar', 'Wash care: Hand wash cold', 'Age: 3–12 years'],
    sizes: ['3–4Y', '5–6Y', '7–8Y', '9–10Y', '11–12Y'],
  },
  {
    id: 19, slug: 'party-wear-gharara-set',
    name: 'Party Wear Gharara Set', fabric: 'Chiffon · Stitched',
    price: 3500, salePrice: 2450, sale: true, category: 'Kids', bg: '#D8CCB8',
    description: 'A glamorous gharara set for special occasions. The flared chiffon gharara with embellished kurti will make your little one the star of any gathering.',
    details: ['Fabric: Chiffon kurti, net gharara', 'Embellishment: Sequence & beadwork', 'Includes: Kurti, gharara & dupatta', 'Wash care: Dry clean recommended', 'Age: 4–12 years'],
    sizes: ['4–5Y', '6–7Y', '8–9Y', '10–11Y', '12Y'],
  },
  {
    id: 20, slug: 'kids-summer-cotton-kurti',
    name: 'Summer Cotton Kurti', fabric: 'Cotton · Stitched',
    price: 1400, category: 'Kids', bg: '#CCBFA8',
    description: 'A simple, breathable cotton kurti for everyday wear. The easy-care fabric and relaxed fit are perfect for active little ones during the summer months.',
    details: ['Fabric: 100% cotton', 'Style: Casual straight kurti', 'Print: Subtle block print', 'Wash care: Machine wash', 'Age: 3–12 years'],
    sizes: ['3–4Y', '5–6Y', '7–8Y', '9–10Y', '11–12Y'],
  },
]

/* ─── Accordion ─────────────────────────────────────────────── */

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderTop: '1px solid var(--brand-border)' }}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4"
        style={{ background: 'none', border: 'none', cursor: 'pointer', borderRadius: '6px' }}
      >
        <span style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-ink)' }}>
          {title}
        </span>
        <ChevronDown
          size={14}
          strokeWidth={1.5}
          style={{ color: 'var(--brand-muted)', transition: 'transform 200ms ease', transform: open ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }}
        />
      </button>
      {open && (
        <div className="pb-4">
          {children}
        </div>
      )}
    </div>
  )
}

/* ─── Page ──────────────────────────────────────────────────── */

export default function ProductPage() {
  const params = useParams()
  const slug = params?.slug as string

  const product = PRODUCTS.find((p) => p.slug === slug)
  if (!product) return notFound()

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  return <ProductPageContent product={product} related={related} />
}

function ProductPageContent({ product, related }: { product: Product; related: Product[] }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [qty, setQty] = useState(1)
  const [sizeError, setSizeError] = useState(false)
  const [added, setAdded] = useState(false)

  const isUnstitched = product.sizes?.includes('Unstitched')
  const isOneSize = product.sizes?.includes('One Size')
  const needsSize = !isUnstitched && !isOneSize

  function handleAddToCart() {
    if (needsSize && !selectedSize) { setSizeError(true); return }
    setSizeError(false)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div style={{ backgroundColor: 'var(--brand-page)', minHeight: '60vh' }}>

      {/* Breadcrumb */}
      <div style={{ borderBottom: '1px solid var(--brand-border)' }}>
        <div className="container py-[14px]">
          <div className="flex items-center gap-[6px] flex-wrap" style={{ fontSize: '11px', letterSpacing: '0.06em' }}>
            <Link href="/" style={{ color: 'var(--brand-muted)', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={10} strokeWidth={1.5} style={{ color: 'var(--brand-muted)' }} />
            <Link href="/shop" style={{ color: 'var(--brand-muted)', textDecoration: 'none' }}>Shop</Link>
            <ChevronRight size={10} strokeWidth={1.5} style={{ color: 'var(--brand-muted)' }} />
            <span style={{ color: 'var(--brand-ink)' }}>{product.name}</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container py-10 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">

          {/* Image area */}
          <div>
            {/* Main image */}
            <div
              className="w-full relative overflow-hidden"
              style={{ aspectRatio: '2/3', backgroundColor: product.bg }}
            >
              {/* Subtle texture overlay */}
              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage: `repeating-linear-gradient(
                    45deg, var(--brand-ink) 0px, var(--brand-ink) 1px,
                    transparent 1px, transparent 20px
                  )`,
                }}
              />
              {product.sale && (
                <div
                  className="absolute top-3 left-3 z-10"
                  style={{ backgroundColor: 'var(--brand-sale)', color: '#fff', fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 8px' }}
                >
                  Sale
                </div>
              )}
              {product.isNew && !product.sale && (
                <div
                  className="absolute top-3 right-3 z-10"
                  style={{ backgroundColor: 'var(--brand-ink)', color: 'var(--brand-on-dark)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 8px' }}
                >
                  New
                </div>
              )}
            </div>

            {/* Thumbnail row */}
            <div className="flex gap-2 mt-2">
              {[product.bg, '#E4DAC9', '#D8CCB8'].map((c, i) => (
                <button
                  key={i}
                  style={{
                    width: '72px',
                    aspectRatio: '2/3',
                    backgroundColor: c,
                    border: i === 0 ? '1.5px solid var(--brand-ink)' : '1.5px solid transparent',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Product info */}
          <div className="flex flex-col gap-6">

            {/* Name & fabric */}
            <div>
              <p style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--brand-muted)', marginBottom: '8px' }}>
                {product.fabric}
              </p>
              <h1 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 400, color: 'var(--brand-ink)', lineHeight: 1.3, marginBottom: '14px' }}>
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                {product.sale ? (
                  <>
                    <span style={{ fontSize: '20px', fontWeight: 500, color: 'var(--brand-sale)' }}>
                      PKR {product.salePrice!.toLocaleString()}
                    </span>
                    <span style={{ fontSize: '14px', color: 'var(--brand-muted)', textDecoration: 'line-through' }}>
                      PKR {product.price.toLocaleString()}
                    </span>
                    <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--brand-sale)', letterSpacing: '0.06em' }}>
                      {Math.round((1 - product.salePrice! / product.price) * 100)}% OFF
                    </span>
                  </>
                ) : (
                  <span style={{ fontSize: '20px', fontWeight: 400, color: 'var(--brand-ink)' }}>
                    PKR {product.price.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: '1px', backgroundColor: 'var(--brand-border)' }} />

            {/* Size selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: sizeError ? 'var(--brand-sale)' : 'var(--brand-ink)' }}>
                    {isUnstitched ? 'Format' : isOneSize ? 'Size' : `Size${selectedSize ? `: ${selectedSize}` : ''}`}
                  </p>
                  {needsSize && (
                    <button style={{ fontSize: '11px', color: 'var(--brand-muted)', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', letterSpacing: '0.04em' }}>
                      Size guide
                    </button>
                  )}
                </div>

                {sizeError && (
                  <p style={{ fontSize: '11px', color: 'var(--brand-sale)', letterSpacing: '0.04em', marginBottom: '10px' }}>
                    Please select a size to continue.
                  </p>
                )}

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size
                    return (
                      <button
                        key={size}
                        onClick={() => { setSelectedSize(size); setSizeError(false) }}
                        style={{
                          height: '40px',
                          minWidth: '52px',
                          padding: '0 14px',
                          fontSize: '12px',
                          letterSpacing: '0.06em',
                          color: isSelected ? 'var(--brand-on-dark)' : 'var(--brand-ink)',
                          backgroundColor: isSelected ? 'var(--brand-ink)' : 'transparent',
                          border: isSelected ? '1.5px solid var(--brand-ink)' : '1px solid var(--brand-border-md)',
                          cursor: 'pointer',
                          borderRadius: '4px',
                          transition: 'all 150ms ease',
                        }}
                      >
                        {size}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--brand-ink)', marginBottom: '12px' }}>
                Quantity
              </p>
              <div className="flex items-center" style={{ border: '1px solid var(--brand-border-md)', width: 'fit-content', borderRadius: '6px' }}>
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{ width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--brand-ink)', borderRadius: '6px' }}
                >
                  <Minus size={14} strokeWidth={1.5} />
                </button>
                <span style={{ width: '44px', textAlign: 'center', fontSize: '13px', color: 'var(--brand-ink)' }}>
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  style={{ width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--brand-ink)', borderRadius: '6px' }}
                >
                  <Plus size={14} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3">
              <button
                onClick={handleAddToCart}
                style={{
                  height: '52px',
                  width: '100%',
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: added ? 'var(--brand-on-dark)' : 'var(--brand-on-dark)',
                  backgroundColor: added ? 'var(--brand-success)' : 'var(--brand-ink)',
                  border: 'none',
                  cursor: 'pointer',
                  borderRadius: '6px',
                  transition: 'background-color 200ms ease',
                }}
              >
                {added ? 'Added to Bag' : 'Add to Bag'}
              </button>
              <button
                style={{
                  height: '52px',
                  width: '100%',
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--brand-ink)',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--brand-border-md)',
                  cursor: 'pointer',
                  borderRadius: '6px',
                }}
              >
                Buy Now
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-2" style={{ paddingTop: '4px' }}>
              {[
                { label: 'Free Delivery', sub: 'on orders over PKR 5,000' },
                { label: 'Easy Returns', sub: 'within 14 days' },
                { label: 'Cash on Delivery', sub: 'available nationwide' },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center text-center py-3 px-2" style={{ border: '1px solid var(--brand-border)', gap: '4px' }}>
                  <p style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-ink)' }}>
                    {b.label}
                  </p>
                  <p style={{ fontSize: '9px', color: 'var(--brand-muted)', lineHeight: 1.4 }}>
                    {b.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Accordions */}
            <div>
              <Accordion title="Description">
                <p style={{ fontSize: '13px', color: 'var(--brand-secondary)', lineHeight: 1.75 }}>
                  {product.description}
                </p>
              </Accordion>
              <Accordion title="Product Details">
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {product.details?.map((d) => (
                    <li key={d} style={{ fontSize: '12px', color: 'var(--brand-secondary)', lineHeight: 1.6, display: 'flex', gap: '8px' }}>
                      <span style={{ color: 'var(--brand-gold)', flexShrink: 0 }}>—</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </Accordion>
              <Accordion title="Shipping & Returns">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[
                    'Standard delivery: 3–5 working days',
                    'Free delivery on orders over PKR 5,000',
                    'Cash on delivery available nationwide',
                    'Returns accepted within 14 days in original condition',
                    'Exchange or store credit issued (no cash refunds)',
                  ].map((line) => (
                    <p key={line} style={{ fontSize: '12px', color: 'var(--brand-secondary)', lineHeight: 1.6, display: 'flex', gap: '8px' }}>
                      <span style={{ color: 'var(--brand-gold)', flexShrink: 0 }}>—</span>
                      {line}
                    </p>
                  ))}
                </div>
              </Accordion>
              <div style={{ borderTop: '1px solid var(--brand-border)' }} />
            </div>

          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div style={{ borderTop: '1px solid var(--brand-border)' }}>
          <div className="container py-12">
            <p style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brand-ink)', marginBottom: '24px' }}>
              You May Also Like
            </p>
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-px"
              style={{ backgroundColor: 'var(--brand-border)' }}
            >
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="group block"
                  style={{ backgroundColor: 'var(--brand-card)', textDecoration: 'none' }}
                >
                  <div className="relative overflow-hidden" style={{ aspectRatio: '2/3', backgroundColor: p.bg }}>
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
                    {p.sale && (
                      <div className="absolute top-2 left-2 z-10" style={{ backgroundColor: 'var(--brand-sale)', color: '#fff', fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 6px' }}>Sale</div>
                    )}
                    {p.isNew && !p.sale && (
                      <div className="absolute top-2 right-2 z-10" style={{ backgroundColor: 'var(--brand-ink)', color: 'var(--brand-on-dark)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 6px' }}>New</div>
                    )}
                  </div>
                  <div className="p-3 pt-[10px]">
                    <p style={{ fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--brand-muted)', marginBottom: '4px' }}>{p.fabric}</p>
                    <p style={{ fontSize: '12px', color: 'var(--brand-ink)', lineHeight: 1.4, marginBottom: '6px' }}>{p.name}</p>
                    <div className="flex items-baseline gap-2">
                      {p.sale ? (
                        <>
                          <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--brand-sale)' }}>PKR {p.salePrice!.toLocaleString()}</span>
                          <span style={{ fontSize: '11px', color: 'var(--brand-muted)', textDecoration: 'line-through' }}>PKR {p.price.toLocaleString()}</span>
                        </>
                      ) : (
                        <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--brand-ink)' }}>PKR {p.price.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
