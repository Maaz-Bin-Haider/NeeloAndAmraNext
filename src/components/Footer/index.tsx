import Link from 'next/link'
import React from 'react'
import { LogoIcon } from '@/components/icons/logo'
import { Instagram, Facebook, Youtube } from 'lucide-react'
import './footer.css'

const { COMPANY_NAME } = process.env
const currentYear = new Date().getFullYear()

const FOOTER_COLUMNS = [
  {
    heading: 'Help',
    links: [
      { label: 'Contact Us',         href: '/contact' },
      { label: 'Track Order',         href: '/find-order' },
      { label: 'Returns & Exchanges', href: '/returns' },
      { label: 'FAQs',                href: '/faqs' },
      { label: 'Size Guide',          href: '/size-guide' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us',      href: '/about' },
      { label: 'Careers',       href: '/careers' },
      { label: 'Store Locator', href: '/stores' },
      { label: 'Sustainability',href: '/sustainability' },
      { label: 'Press',         href: '/press' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy',  href: '/privacy' },
      { label: 'Terms of Service',href: '/terms' },
      { label: 'Cookie Policy',   href: '/cookies' },
      { label: 'Shipping Policy', href: '/shipping' },
    ],
  },
]

const SOCIAL = [
  { label: 'Instagram', href: 'https://instagram.com', Icon: Instagram },
  { label: 'Facebook',  href: 'https://facebook.com',  Icon: Facebook },
  { label: 'YouTube',   href: 'https://youtube.com',   Icon: Youtube },
]

export async function Footer() {
  return (
    <footer className="pb-14 md:pb-0" style={{ backgroundColor: 'var(--brand-card)', borderTop: '1px solid var(--brand-border)' }}>

      {/* Newsletter strip */}
      <div className="w-full py-10" style={{ borderBottom: '1px solid var(--brand-border)' }}>
        <div className="container flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-ink)', marginBottom: '6px' }}>
              Stay in the loop
            </p>
            <p style={{ fontSize: '13px', color: 'var(--brand-secondary)', lineHeight: 1.5 }}>
              New arrivals, exclusive offers &amp; collection previews.
            </p>
          </div>
          <form
            className="flex w-full md:w-auto"
            style={{ maxWidth: '400px', border: '1px solid var(--brand-border-md)' }}
          >
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address for newsletter"
              className="flex-1 h-11 px-4 bg-transparent outline-none"
              style={{ fontSize: '12px', letterSpacing: '0.04em', color: 'var(--brand-ink)', border: 'none' }}
            />
            <button
              type="submit"
              className="footer-subscribe-btn h-11 px-5 flex-shrink-0"
              style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Link columns */}
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
            <LogoIcon className="w-[100px]" />
            <p style={{ fontSize: '12px', lineHeight: 1.75, color: 'var(--brand-secondary)', maxWidth: '240px' }}>
              Premium Pakistani clothing crafted with care — for every occasion, every season.
            </p>
            <div className="flex items-center gap-4">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="footer-social-link"
                >
                  <Icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="flex flex-col gap-4">
              <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-ink)' }}>
                {col.heading}
              </p>
              <ul className="flex flex-col gap-[10px]" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="footer-link"
                      style={{ fontSize: '12px', lineHeight: 1.5, letterSpacing: '0.02em' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container py-5" style={{ borderTop: '1px solid var(--brand-border)' }}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <p style={{ fontSize: '11px', color: 'var(--brand-muted)', letterSpacing: '0.04em' }}>
            &copy; {currentYear} {COMPANY_NAME || 'Neelo & Amra'}. All rights reserved.
          </p>
          <p style={{ fontSize: '11px', color: 'var(--brand-muted)', letterSpacing: '0.04em' }}>
            Designed &amp; built with care in Pakistan.
          </p>
        </div>
      </div>
    </footer>
  )
}
