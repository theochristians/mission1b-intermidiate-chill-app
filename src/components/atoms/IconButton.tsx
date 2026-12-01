import type { ButtonHTMLAttributes } from 'react'

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  variant?: 'outline' | 'solid' | 'dark'
  size?: 'sm' | 'md'
}

const variants = {
  outline: 'border border-white/50 text-white hover:bg-white/10',
  solid: 'bg-white text-black hover:bg-white/85',
  dark: 'bg-[#2f3334] border border-white/10 text-white hover:bg-[#3d4142]',
}

export function IconButton({ label, variant = 'outline', size = 'md', className = '', children, ...rest }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex shrink-0 items-center justify-center rounded-full transition-colors ${size === 'sm' ? 'size-8' : 'size-10'} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
