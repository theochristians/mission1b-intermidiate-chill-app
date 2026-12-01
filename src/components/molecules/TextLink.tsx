import type { ReactNode } from 'react'

type TextLinkProps = { href: string; children: ReactNode; className?: string }

export function TextLink({ href, children, className = '' }: TextLinkProps) {
  return (
    <a href={href} className={`font-bold text-white underline-offset-4 hover:underline ${className}`}>
      {children}
    </a>
  )
}
