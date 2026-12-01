import type { FormEvent, ReactNode } from 'react'
import { Logo } from '../atoms/Logo'

type AuthCardProps = {
  title: string
  subtitle: string
  onSubmit: (e: FormEvent<HTMLFormElement>) => void
  children: ReactNode
}

export function AuthCard({ title, subtitle, onSubmit, children }: AuthCardProps) {
  return (
    <div className="w-full max-w-[529px] rounded-2xl bg-[#181a1c]/85 px-6 py-8 shadow-2xl ring-1 ring-white/5 backdrop-blur-md sm:px-10 sm:py-10">
      <div className="mb-6 flex flex-col items-center gap-5 text-center sm:mb-9 sm:gap-9">
        <Logo size="lg" />
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <h1 className="text-2xl font-bold sm:text-[32px]">{title}</h1>
          <p className="text-xs sm:text-base">{subtitle}</p>
        </div>
      </div>
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5 sm:gap-6">
        {children}
      </form>
    </div>
  )
}
