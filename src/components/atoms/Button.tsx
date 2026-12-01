import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'brand' | 'ghost'
type Size = 'sm' | 'md'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  icon?: ReactNode
}

const variants: Record<Variant, string> = {
  primary: 'bg-[#3d4142] border border-white/20 hover:bg-[#4d5253] active:bg-[#35393a]',
  outline: 'border border-white/20 bg-transparent hover:bg-white/10',
  brand: 'bg-brand hover:bg-[#1a2bb8]',
  ghost: 'bg-white/10 hover:bg-white/20',
}

const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs sm:h-10 sm:px-6 sm:text-sm',
  md: 'h-10 px-6 text-sm sm:h-12 sm:text-base',
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth,
  icon,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-bold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  )
}
