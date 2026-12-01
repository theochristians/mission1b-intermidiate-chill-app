import type { ReactNode } from 'react'

type BadgeProps = {
  variant: 'episode' | 'top10' | 'age'
  children?: ReactNode
  className?: string
}

export function Badge({ variant, children, className = '' }: BadgeProps) {
  if (variant === 'top10') {
    return (
      <span className={`flex w-7 flex-col items-center rounded-bl-sm rounded-tr-sm bg-[#b71f1d] py-1 text-[9px] font-bold leading-tight sm:w-8 sm:text-[11px] ${className}`}>
        <span>Top</span>
        <span>10</span>
      </span>
    )
  }
  if (variant === 'episode') {
    return (
      <span className={`rounded-full bg-brand px-2 py-0.5 text-[9px] font-bold sm:px-2.5 sm:py-1 sm:text-xs ${className}`}>
        {children ?? 'Episode Baru'}
      </span>
    )
  }
  return (
    <span className={`inline-flex items-center justify-center rounded-full border border-white/40 px-2 py-0.5 text-xs font-bold text-white/80 ${className}`}>
      {children}
    </span>
  )
}
