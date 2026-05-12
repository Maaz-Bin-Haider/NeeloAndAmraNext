'use client'

import type { Header } from '@/payload-types'
import { useAuth } from '@/providers/Auth'
import { LogoIcon } from '@/components/icons/logo'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Menu, X, ChevronRight } from 'lucide-react'

interface Props {
  menu: Header['navItems']
}

const NAV_LINKS = [
  { label: 'New Arrivals', href: '/shop?sort=newest' },
  { label: 'Women', href: '/shop?category=women' },
  { label: 'Men', href: '/shop?category=men' },
  { label: 'Kids', href: '/shop?category=kids' },
  { label: 'Sale', href: '/shop?sale=true', sale: true },
]

export function MobileMenu({ menu }: Props) {
  const { user } = useAuth()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => { setIsOpen(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      {/* Hamburger trigger */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        className="flex items-center justify-center w-11 h-11"
        style={{ color: 'var(--brand-ink)' }}
      >
        <Menu size={20} strokeWidth={1.5} />
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[499]"
          style={{ background: 'rgba(28,24,18,0.45)' }}
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className="fixed top-0 left-0 h-full z-[500] flex flex-col overflow-y-auto"
        style={{
          width: '85vw',
          maxWidth: '360px',
          backgroundColor: 'var(--brand-card)',
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 320ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {/* Drawer header */}
        <div
          className="flex items-center justify-between px-5 h-[56px] flex-shrink-0"
          style={{ borderBottom: '1px solid var(--brand-border)' }}
        >
          <LogoIcon className="w-[100px]" />
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="flex items-center justify-center w-10 h-10"
            style={{ color: 'var(--brand-ink)' }}
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 py-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-between px-5 py-4"
              style={{
                borderBottom: '1px solid var(--brand-border)',
                fontSize: '13px',
                fontWeight: 400,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: link.sale ? 'var(--brand-sale)' : 'var(--brand-ink)',
                textDecoration: 'none',
              }}
            >
              {link.label}
              <ChevronRight size={14} strokeWidth={1.5} style={{ color: 'var(--brand-muted)' }} />
            </Link>
          ))}
        </nav>

        {/* Account section */}
        <div
          className="px-5 py-6 flex-shrink-0"
          style={{ borderTop: '1px solid var(--brand-border)' }}
        >
          {user ? (
            <div className="flex flex-col gap-3">
              <p style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--brand-muted)' }}>
                My Account
              </p>
              {[
                { label: 'Orders', href: '/orders' },
                { label: 'Addresses', href: '/account/addresses' },
                { label: 'Manage Account', href: '/account' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{ fontSize: '13px', color: 'var(--brand-ink)', textDecoration: 'none', letterSpacing: '0.04em' }}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/logout"
                className="mt-2 flex items-center justify-center h-10 w-full"
                style={{
                  border: '1px solid var(--brand-border-md)',
                  fontSize: '12px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--brand-ink)',
                  textDecoration: 'none',
                }}
              >
                Log Out
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <Link
                href="/login"
                className="flex items-center justify-center h-11 w-full"
                style={{
                  backgroundColor: 'var(--brand-btn)',
                  color: 'var(--brand-on-dark)',
                  fontSize: '12px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                Log In
              </Link>
              <Link
                href="/create-account"
                className="flex items-center justify-center h-11 w-full"
                style={{
                  border: '1px solid var(--brand-border-md)',
                  fontSize: '12px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--brand-ink)',
                  textDecoration: 'none',
                }}
              >
                Create Account
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
