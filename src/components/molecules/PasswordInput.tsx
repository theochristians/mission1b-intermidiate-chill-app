import { useState, type InputHTMLAttributes } from 'react'
import { Input } from '../atoms/Input'
import { EyeIcon, EyeOffIcon } from '../atoms/Icon'

type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { invalid?: boolean }

export function PasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false)
  return (
    <Input
      {...props}
      type={visible ? 'text' : 'password'}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
          className="ml-2 text-white/70 transition-colors hover:text-white"
        >
          {visible ? <EyeIcon size={18} /> : <EyeOffIcon size={18} />}
        </button>
      }
    />
  )
}
