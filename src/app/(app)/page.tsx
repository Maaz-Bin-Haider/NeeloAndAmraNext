'use client'

import Link from 'next/link'
import React from 'react'
import { ArrowRight } from 'lucide-react'

/* ─── Data ───────────────────────────────────── */

const CATEGORIES = [
  { label: 'Unstitched',    sub: 'From PKR 2,500', href: '/shop?category=unstitched', bg: '#EDE6D9' },
  { label: 'Ready to Wear', sub: 'From PKR 3,800', href: '/shop?category=pret',        bg: '#E4DAC9' },
  { label: 'Luxury Pret',   sub: 'From PKR 7,500', href: '/shop?category=luxury',      bg: '#D8CCB8' },
  { label: 'Accessories',   sub: 'From PKR 800',   href: '/shop?category=accessories', bg: '#CCBFA8' },
]

const NEW_ARRIVALS = [
  { name: 'Embroidered Lawn Dupatta Set',  fabric: 'Lawn · 3-Piece',    price: 'PKR 4,200', sale: false, bg: '#EDE6D9' },
  { name: 'Printed Chiffon Kurta',         fabric: 'Chiffon · Stitched', price: 'PKR 3,800', sale: false, bg: '#E4DAC9' },
  { name: 'Block Print Cotton Suit',        fabric: 'Cotton · Unstitched',price: 'PKR 5,500', sale: true,  salePrice: 'PKR 3,850', bg: '#D8CCB8' },
  { name: 'Floral Organza Formal Set',      fabric: 'Organza · 3-Piece',  price: 'PKR 6,200', sale: false, bg: '#CCBFA8' },
]

/* ─── Sub-components ────────────────────────── */

function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        minHeight: 'calc(100svh - 94px)',
        background: 'radial-gradient(ellipse 90% 80% at 65% 45%, #E8D9BF 0%, #F4EEE4 45%, #FDFAF5 100%)',
      }}
    >
      <div className="container h-full flex flex-col md:flex-row items-center gap-10 py-16 md:py-0" style={{ minHeight: 'inherit' }}>

        {/* Text column */}
        <div className="flex flex-col items-start gap-6 md:w-[52%] z-10 order-2 md:order-1">
          <p
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--brand-gold)',
            }}
          >
            Summer 2026 Collection
          </p>

          <h1
            className="font-display tracking-tight"
            style={{ fontSize: 'clamp(56px, 8vw, 100px)', color: 'var(--brand-ink)' }}
          >
            Elegance<br />
            In Every<br />
            Thread
          </h1>

          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.65,
              color: 'var(--brand-secondary)',
              maxWidth: '380px',
            }}
          >
            Premium Pakistani clothing crafted for the modern woman — from everyday pret to festive luxury.
          </p>

          <div className="flex items-center gap-4 flex-wrap mt-2">
            <Link
              href="/shop"
              className="flex items-center justify-center h-12 px-8 transition-colors duration-200"
              style={{
                backgroundColor: 'var(--brand-btn)',
                color: 'var(--brand-on-dark)',
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--brand-btn-hover)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--brand-btn)' }}
            >
              Shop Now
            </Link>
            <Link
              href="/shop?collection=lookbook"
              className="flex items-center gap-2 h-12 px-2 group"
              style={{
                fontSize: '12px',
                fontWeight: 400,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--brand-ink)',
                textDecoration: 'none',
              }}
            >
              Explore Lookbook
              <ArrowRight
                size={14}
                strokeWidth={1.5}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Image column — placeholder for photography */}
        <div
          className="w-full md:w-[48%] order-1 md:order-2 flex-shrink-0"
          style={{ aspectRatio: '3/4', maxHeight: '70svh' }}
        >
          <div
            className="w-full h-full relative overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #D8CCB8 0%, #C4B49A 60%, #B8A48A 100%)' }}
          >
            {/* Decorative geometric overlay suggesting fabric pattern */}
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  45deg,
                  var(--brand-ink) 0px,
                  var(--brand-ink) 1px,
                  transparent 1px,
                  transparent 24px
                )`,
              }}
            />
            <div
              className="absolute bottom-6 left-6 right-6 p-4"
              style={{ backgroundColor: 'rgba(253,250,245,0.85)' }}
            >
              <p
                style={{
                  fontSize: '10px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--brand-muted)',
                  marginBottom: '4px',
                }}
              >
                Featured
              </p>
              <p style={{ fontSize: '13px', color: 'var(--brand-ink)', fontWeight: 400 }}>
                Summer Lawn Collection 2026
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
        <div
          className="w-px h-10"
          style={{
            background: 'linear-gradient(to bottom, var(--brand-gold), transparent)',
          }}
        />
        <p style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--brand-muted)' }}>
          Scroll
        </p>
      </div>
    </section>
  )
}

function CategorySection() {
  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: 'var(--brand-page)' }}>
      <div className="container">
        <div className="flex items-end justify-between mb-8">
          <h2
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--brand-ink)',
            }}
          >
            Shop the Collection
          </h2>
          <Link
            href="/shop"
            className="flex items-center gap-2 group"
            style={{
              fontSize: '11px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--brand-secondary)',
              textDecoration: 'none',
              transition: 'color 150ms ease',
            }}
          >
            View All
            <ArrowRight size={12} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-0" style={{ border: '1px solid var(--brand-border)' }}>
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="group relative block"
              style={{
                borderRight: i < 3 ? '1px solid var(--brand-border)' : 'none',
                textDecoration: 'none',
              }}
            >
              {/* Image area */}
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: '2/3', backgroundColor: cat.bg }}
              >
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      -45deg,
                      var(--brand-ink) 0px,
                      var(--brand-ink) 1px,
                      transparent 1px,
                      transparent 20px
                    )`,
                  }}
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: 'rgba(28,24,18,0.06)' }}
                />
              </div>

              {/* Label */}
              <div
                className="px-3 py-3"
                style={{ borderTop: '1px solid var(--brand-border)' }}
              >
                <p
                  style={{
                    fontSize: '12px',
                    fontWeight: 400,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--brand-ink)',
                    marginBottom: '3px',
                  }}
                >
                  {cat.label}
                </p>
                <p style={{ fontSize: '11px', color: 'var(--brand-muted)' }}>{cat.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function NewArrivalsSection() {
  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: 'var(--brand-beige)' }}>
      <div className="container">
        <div className="flex items-end justify-between mb-8">
          <h2
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--brand-ink)',
            }}
          >
            New Arrivals
          </h2>
          <Link
            href="/shop?sort=newest"
            className="flex items-center gap-2 group"
            style={{
              fontSize: '11px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--brand-secondary)',
              textDecoration: 'none',
            }}
          >
            View All <ArrowRight size={12} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px" style={{ backgroundColor: 'var(--brand-border)' }}>
          {NEW_ARRIVALS.map((product) => (
            <article
              key={product.name}
              className="group bg-white cursor-pointer"
              style={{ backgroundColor: 'var(--brand-card)' }}
            >
              {/* Image */}
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: '2/3', backgroundColor: product.bg }}
              >
                <div
                  className="absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      90deg,
                      var(--brand-ink) 0px,
                      var(--brand-ink) 1px,
                      transparent 1px,
                      transparent 22px
                    )`,
                  }}
                />
                {/* Image scale on hover */}
                <div
                  className="absolute inset-0 transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
                  style={{ backgroundColor: product.bg }}
                />

                {/* Sale badge */}
                {product.sale && (
                  <div
                    className="absolute top-2 left-2 z-10 px-[6px] py-[3px]"
                    style={{
                      backgroundColor: 'var(--brand-sale)',
                      color: '#fff',
                      fontSize: '9px',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Sale
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-2 pt-[10px]">
                <p
                  style={{
                    fontSize: '10px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--brand-muted)',
                    marginBottom: '4px',
                  }}
                >
                  {product.fabric}
                </p>
                <p
                  style={{
                    fontSize: '12px',
                    color: 'var(--brand-ink)',
                    lineHeight: 1.35,
                    marginBottom: '6px',
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                  }}
                >
                  {product.name}
                </p>
                <div className="flex items-baseline gap-2">
                  {product.sale ? (
                    <>
                      <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--brand-sale)' }}>
                        {product.salePrice}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--brand-muted)', textDecoration: 'line-through' }}>
                        {product.price}
                      </span>
                    </>
                  ) : (
                    <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--brand-ink)' }}>
                      {product.price}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function EditorialSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2" style={{ minHeight: '560px' }}>
      {/* Image side */}
      <div
        className="relative order-2 md:order-1"
        style={{
          minHeight: '400px',
          background: 'linear-gradient(135deg, #C4B49A 0%, #B0A08A 50%, #9C8C78 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              var(--brand-ink) 0px,
              var(--brand-ink) 1px,
              transparent 1px,
              transparent 18px
            )`,
          }}
        />
        <div
          className="absolute bottom-8 left-8 right-8 p-5"
          style={{ backgroundColor: 'rgba(253,250,245,0.9)', borderLeft: '3px solid var(--brand-gold)' }}
        >
          <p style={{ fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--brand-gold)', marginBottom: '6px' }}>
            Craftsmanship
          </p>
          <p style={{ fontSize: '14px', color: 'var(--brand-ink)', lineHeight: 1.5 }}>
            "Every stitch tells a story of heritage and precision."
          </p>
        </div>
      </div>

      {/* Text side */}
      <div
        className="flex flex-col justify-center px-8 py-16 md:px-16 order-1 md:order-2"
        style={{ backgroundColor: 'var(--brand-surface)' }}
      >
        <p
          style={{
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--brand-gold)',
            marginBottom: '20px',
          }}
        >
          Our Story
        </p>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(40px, 5vw, 64px)',
            color: 'var(--brand-ink)',
            marginBottom: '24px',
          }}
        >
          Rooted in<br />Tradition,<br />Made for<br />Today
        </h2>
        <p
          style={{
            fontSize: '14px',
            lineHeight: 1.75,
            color: 'var(--brand-secondary)',
            marginBottom: '32px',
            maxWidth: '380px',
          }}
        >
          Neelo &amp; Amra brings together generations of textile craft with contemporary design sensibility.
          Each piece is thoughtfully curated to honour our cultural roots while speaking to modern life.
        </p>
        <Link
          href="/about"
          className="flex items-center gap-3 group w-fit"
          style={{
            fontSize: '11px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--brand-ink)',
            textDecoration: 'none',
          }}
        >
          <span style={{ borderBottom: '1px solid var(--brand-ink)', paddingBottom: '2px' }}>Read Our Story</span>
          <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}

function FeaturedCollectionBanner() {
  return (
    <section
      className="relative w-full flex items-center justify-center py-24 md:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #1C1812 0%, #3A3020 60%, #1C1812 100%)',
        minHeight: '400px',
      }}
    >
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            var(--brand-gold) 0px,
            var(--brand-gold) 1px,
            transparent 1px,
            transparent 28px
          )`,
        }}
      />

      <div className="relative z-10 text-center px-4 flex flex-col items-center gap-6">
        <p
          style={{
            fontSize: '10px',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'var(--brand-gold)',
          }}
        >
          Now Available
        </p>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(48px, 7vw, 88px)',
            color: 'var(--brand-on-dark)',
            letterSpacing: '-0.01em',
          }}
        >
          The Summer<br />Edit 2026
        </h2>
        <p
          style={{
            fontSize: '14px',
            color: 'rgba(253,250,245,0.65)',
            letterSpacing: '0.04em',
            maxWidth: '400px',
            lineHeight: 1.6,
          }}
        >
          Lightweight fabrics, vibrant prints, and silhouettes designed for the warmth of the season.
        </p>
        <Link
          href="/shop?collection=summer-2026"
          className="flex items-center justify-center h-12 px-10 mt-2 transition-colors duration-200"
          style={{
            border: '1px solid var(--brand-gold)',
            color: 'var(--brand-gold)',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement
            el.style.backgroundColor = 'var(--brand-gold)'
            el.style.color = 'var(--brand-ink)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement
            el.style.backgroundColor = 'transparent'
            el.style.color = 'var(--brand-gold)'
          }}
        >
          Shop the Edit
        </Link>
      </div>
    </section>
  )
}

function NewsletterSection() {
  return (
    <section
      className="py-16 md:py-20"
      style={{ backgroundColor: 'var(--brand-beige)' }}
    >
      <div className="container flex flex-col items-center text-center gap-6 max-w-xl mx-auto">
        <p
          style={{
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--brand-gold)',
          }}
        >
          Join the Circle
        </p>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(36px, 5vw, 56px)',
            color: 'var(--brand-ink)',
          }}
        >
          First Access,<br />Always
        </h2>
        <p style={{ fontSize: '14px', color: 'var(--brand-secondary)', lineHeight: 1.65, maxWidth: '340px' }}>
          Be the first to know about new drops, exclusive sales, and behind-the-scenes stories.
        </p>
        <form
          className="w-full flex mt-2"
          style={{
            maxWidth: '420px',
            border: '1px solid var(--brand-border-md)',
          }}
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Enter your email"
            aria-label="Email for newsletter"
            className="flex-1 h-12 px-4 bg-transparent outline-none"
            style={{
              fontSize: '13px',
              color: 'var(--brand-ink)',
              border: 'none',
              letterSpacing: '0.02em',
            }}
          />
          <button
            type="submit"
            className="h-12 px-6 flex-shrink-0 transition-colors duration-200"
            style={{
              backgroundColor: 'var(--brand-btn)',
              color: 'var(--brand-on-dark)',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Subscribe
          </button>
        </form>
        <p style={{ fontSize: '11px', color: 'var(--brand-muted)', letterSpacing: '0.02em' }}>
          No spam. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}

/* ─── Page Assembly ──────────────────────────── */

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <NewArrivalsSection />
      <EditorialSection />
      <FeaturedCollectionBanner />
      <NewsletterSection />
    </>
  )
}
