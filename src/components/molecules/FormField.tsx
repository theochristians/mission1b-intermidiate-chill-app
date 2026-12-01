import type { ReactNode } from 'react'

type FormFieldProps = {
  id: string
  label: string
  error?: string
  children: ReactNode
}

export function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5 sm:gap-2">
      <label htmlFor={id} className="text-sm font-bold sm:text-lg sm:font-normal">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="px-4 text-xs text-red-300 sm:text-sm">
          {error}
        </p>
      )}
    </div>
  )
}
