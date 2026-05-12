import React from 'react'

const messages = [
  'Free delivery on orders over PKR 5,000',
  'Cash on delivery available nationwide',
  'New Summer 2026 Collection — Now Live',
  'Easy returns within 14 days',
]

// 8 total repetitions = two virtual copies of 4 reps each.
// One virtual copy (~16 items × ~280 px ≈ 4 480 px) exceeds any viewport,
// so there is never empty space visible during the scroll.
// translateX(-50%) shifts exactly one virtual copy → seamless forever.
const allItems = Array.from({ length: 8 }, () => messages).flat()

export function AnnouncementBar() {
  return (
    <div
      className="w-full overflow-hidden"
      style={{ backgroundColor: 'var(--brand-ann-bg)', color: 'var(--brand-ann-text)', height: '38px' }}
      aria-label="Announcements"
    >
      <div className="flex items-center h-full">
        <div className="marquee-track">
          {allItems.map((msg, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-6 px-10"
              style={{
                fontSize: '11px',
                fontWeight: 400,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              {msg}
              <span
                style={{
                  display: 'inline-block',
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--brand-gold)',
                  flexShrink: 0,
                }}
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
