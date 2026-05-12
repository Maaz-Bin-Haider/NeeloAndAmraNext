'use client'

import './index.css'
import Link from 'next/link'
import React, { useEffect, useRef, useState, Suspense } from 'react'
import { usePathname } from 'next/navigation'
import { Search, User, ShoppingBag } from 'lucide-react'
import { cn } from '@/utilities/cn'
import { LogoIcon } from '@/components/icons/logo'
import { Cart } from '@/components/Cart'
import { OpenCartButton } from '@/components/Cart/OpenCart'
import { MobileMenu } from './MobileMenu'
import type { Header } from 'src/payload-types'

type Props = { header: Header }

const NAV_LINKS = [
  { label: 'New Arrivals', href: '/shop?sort=newest' },
  { label: 'Women', href: '/shop?category=women' },
  { label: 'Men', href: '/shop?category=men' },
  { label: 'Kids', href: '/shop?category=kids' },
  { label: 'Sale', href: '/shop?sale=true', sale: true },
]

export function HeaderClient({ header }: Props) {
  const menu = header?.navItems || []
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-shadow duration-200',
        scrolled ? 'shadow-[0_1px_0_0_var(--brand-border)]' : '',
      )}
      style={{ backgroundColor: 'var(--brand-card)' }}
    >
      <div className="container">
        <div className="flex items-center justify-between h-[56px] md:h-[64px]">

          {/* — Mobile: Hamburger left — */}
          <div className="flex items-center md:hidden">
            <Suspense fallback={null}>
              <MobileMenu menu={menu} />
            </Suspense>
          </div>

          {/* — Desktop: Logo left; Mobile: Logo centered — */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 md:left-auto flex items-center"
            aria-label="Neelo & Amra — Home"
          >
            <LogoIcon className="w-[110px] md:w-[130px]" />
          </Link>

          {/* — Desktop: Nav links centered — */}
          <nav className="hidden md:flex items-center gap-7 absolute left-1/2 -translate-x-1/2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn('nav-link', {
                  'nav-link--sale': link.sale,
                  'nav-link--active': pathname === link.href,
                })}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* — Icons: right — */}
          <div className="flex items-center gap-1">
            <Link href="/search" aria-label="Search" className="header-icon-btn hidden md:flex">
              <Search size={18} strokeWidth={1.5} />
            </Link>
            <Link href="/login" aria-label="Account" className="header-icon-btn hidden md:flex">
              <User size={18} strokeWidth={1.5} />
            </Link>
            <Suspense fallback={<OpenCartButton />}>
              <Cart />
            </Suspense>
          </div>

        </div>
      </div>
    </header>
  )
}
