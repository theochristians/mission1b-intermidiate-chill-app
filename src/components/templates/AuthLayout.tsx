import type { ReactNode } from 'react'

type AuthLayoutProps = { background: string; children: ReactNode }

export function AuthLayout({ background, children }: AuthLayoutProps) {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-16 sm:py-20">
      <img src={background} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative flex w-full justify-center">{children}</div>
    </main>
  )
}
