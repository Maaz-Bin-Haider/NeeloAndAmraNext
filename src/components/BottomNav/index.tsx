'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Grid2X2, Search, Heart, User } from 'lucide-react'
import { cn } from '@/utilities/cn'
import React from 'react'

const NAV_ITEMS = [
  { label: 'Home',     href: '/',        Icon: Home },
  { label: 'Shop',     href: '/shop',    Icon: Grid2X2 },
  { label: 'Search',   href: '/search',  Icon: Search },
  { label: 'Wishlist', href: '/wishlist',Icon: Heart },
  { label: 'Account',  href: '/account', Icon: User },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden"
      style={{
        height: '56px',
        backgroundColor: 'var(--brand-card)',
        borderTop: '1px solid var(--brand-border)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {NAV_ITEMS.map(({ label, href, Icon }) => {
        const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href)
        return (
          <Link
            key={href}
            href={href}
            className="flex flex-col items-center justify-center flex-1 gap-[3px] no-underline"
            style={{
              color: isActive ? 'var(--brand-gold)' : 'var(--brand-muted)',
              transition: 'color 150ms ease',
              fontSize: '9px',
              fontWeight: 500,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon
              size={20}
              strokeWidth={isActive ? 1.75 : 1.5}
            />
            <span>{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
