import { cn } from '@/utilities/cn'
import React from 'react'

interface LogoIconProps {
  className?: string
  alt?: string
}

export function LogoIcon({ className, alt = 'Neelo & Amra' }: LogoIconProps) {
  return (
    <img
      src="/logo.svg"
      alt={alt}
      className={cn('h-auto w-auto', className)}
      draggable={false}
    />
  )
}
