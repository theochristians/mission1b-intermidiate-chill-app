import { useState, type ChangeEvent, type FormEvent } from 'react'
import { images } from '../data/movies'
import { register } from '../lib/auth'
import { Input } from '../components/atoms/Input'
import { AuthActions } from '../components/molecules/AuthActions'
import { FormField } from '../components/molecules/FormField'
import { PasswordInput } from '../components/molecules/PasswordInput'
import { TextLink } from '../components/molecules/TextLink'
import { AuthCard } from '../components/organisms/AuthCard'
import { AuthLayout } from '../components/templates/AuthLayout'

type Errors = Partial<Record<'username' | 'password' | 'confirm', string>>

export function RegisterPage({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState({ username: '', password: '', confirm: '' })
  const [errors, setErrors] = useState<Errors>({})
  const set = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    if (form.username.trim().length < 3) next.username = 'Username minimal 3 karakter'
    if (form.password.length < 6) next.password = 'Kata sandi minimal 6 karakter'
    if (form.confirm !== form.password) next.confirm = 'Konfirmasi kata sandi tidak cocok'
    if (!next.username) {
      const err = register(form.username.trim(), form.password)
      if (err && !next.password && !next.confirm) next.username = err
    }
    setErrors(next)
    if (Object.keys(next).length === 0) onSuccess()
  }

  return (
    <AuthLayout background={images.registerBg}>
      <AuthCard title="Daftar" subtitle="Selamat datang!" onSubmit={submit}>
        <FormField id="username" label="Username" error={errors.username}>
          <Input id="username" autoComplete="username" placeholder="Masukkan username" value={form.username} invalid={!!errors.username} onChange={set('username')} />
        </FormField>
        <FormField id="password" label="Kata Sandi" error={errors.password}>
          <PasswordInput id="password" autoComplete="new-password" placeholder="Masukkan kata sandi" value={form.password} invalid={!!errors.password} onChange={set('password')} />
        </FormField>
        <div className="flex flex-col gap-2">
          <FormField id="confirm" label="Konfirmasi Kata Sandi" error={errors.confirm}>
            <PasswordInput id="confirm" autoComplete="new-password" placeholder="Masukkan kata sandi" value={form.confirm} invalid={!!errors.confirm} onChange={set('confirm')} />
          </FormField>
          <p className="text-xs text-white/80 sm:text-base">
            Sudah punya akun? <TextLink href="#/login">Masuk</TextLink>
          </p>
        </div>
        <AuthActions submitLabel="Daftar" googleLabel="Daftar dengan Google" />
      </AuthCard>
    </AuthLayout>
  )
}
