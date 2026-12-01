import { ClapperIcon } from './Icon'

type LogoProps = {
  size?: 'sm' | 'md' | 'lg'
  /** Hide the wordmark below the `sm` breakpoint (icon-only on mobile). */
  compactOnMobile?: boolean
}

const sizes = {
  sm: { icon: 18, text: 'text-xl' },
  md: { icon: 24, text: 'text-3xl' },
  lg: { icon: 30, text: 'text-4xl sm:text-[44px]' },
}

export function Logo({ size = 'md', compactOnMobile = false }: LogoProps) {
  const s = sizes[size]
  return (
    <span className="inline-flex items-center gap-2 text-white" aria-label="Chill">
      <ClapperIcon size={s.icon} />
      <span className={`font-display leading-none tracking-wide ${s.text} ${compactOnMobile ? 'hidden sm:inline' : ''}`}>
        CHILL
      </span>
    </span>
  )
}
