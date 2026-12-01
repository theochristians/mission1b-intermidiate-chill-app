import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  trailing?: ReactNode
  invalid?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { trailing, invalid, className = '', ...rest },
  ref,
) {
  return (
    <div
      className={`flex h-10 items-center rounded-full border bg-transparent px-4 transition-colors focus-within:border-white/70 sm:h-12 sm:px-5 ${invalid ? 'border-red-400/80' : 'border-white/25 hover:border-white/45'} ${className}`}
    >
      <input
        ref={ref}
        aria-invalid={invalid || undefined}
        className="h-full w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-white/60 sm:text-base"
        {...rest}
      />
      {trailing}
    </div>
  )
})
