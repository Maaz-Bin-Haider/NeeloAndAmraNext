'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/payload-types'

export const ProductCard: React.FC<{ doc: Product }> = ({ doc }) => {
  const { title, slug, priceInUSD, meta } = doc
  const href = `/products/${slug}`
  
  const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  const imageUrl = meta?.image && typeof meta.image === 'object' 
    ? `${serverUrl}${meta.image.url}` 
    : null

  return (
    <Link href={href} className="group block border border-zinc-800 rounded-lg overflow-hidden hover:border-zinc-500 transition-colors bg-black text-white">
      <div className="relative aspect-[4/5] bg-zinc-900">
        {imageUrl ? (
          <Image 
            src={imageUrl} 
            alt={title || 'Product Image'} 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-500" 
          />
        ) : (
          <div className="flex items-center justify-center h-full text-zinc-500 text-xs uppercase">No Image</div>
        )}
      </div>
      <div className="p-4 border-t border-zinc-800">
        <h3 className="font-medium text-sm truncate uppercase tracking-wider">{title}</h3>
        {priceInUSD && (
          <p className="text-zinc-400 mt-1 text-sm">
            ${(priceInUSD / 100).toFixed(2)}
          </p>
        )}
      </div>
    </Link>
  )
}