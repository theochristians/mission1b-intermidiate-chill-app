import { useState, type FormEvent } from 'react'
import { images } from '../data/movies'
import { login } from '../lib/auth'
import { Input } from '../components/atoms/Input'
import { AuthActions } from '../components/molecules/AuthActions'
import { FormField } from '../components/molecules/FormField'
import { PasswordInput } from '../components/molecules/PasswordInput'
import { TextLink } from '../components/molecules/TextLink'
import { AuthCard } from '../components/organisms/AuthCard'
import { AuthLayout } from '../components/templates/AuthLayout'

export function LoginPage({ onSuccess }: { onSuccess: () => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!username.trim() || !password) return setError('Username dan kata sandi wajib diisi')
    const err = login(username.trim(), password)
    if (err) return setError(err)
    onSuccess()
  }

  return (
    <AuthLayout background={images.loginBg}>
      <AuthCard title="Masuk" subtitle="Selamat datang kembali!" onSubmit={submit}>
        <FormField id="username" label="Username">
          <Input id="username" autoComplete="username" placeholder="Masukkan username" value={username} onChange={(e) => setUsername(e.target.value)} />
        </FormField>
        <div className="flex flex-col gap-2">
          <FormField id="password" label="Kata Sandi" error={error}>
            <PasswordInput id="password" autoComplete="current-password" placeholder="Masukkan kata sandi" value={password} invalid={!!error} onChange={(e) => setPassword(e.target.value)} />
          </FormField>
          <div className="flex justify-between text-xs text-white/80 sm:text-base">
            <span>
              Belum punya akun? <TextLink href="#/register">Daftar</TextLink>
            </span>
            <a href="#/login" className="text-white hover:underline">Lupa kata sandi?</a>
          </div>
        </div>
        <AuthActions submitLabel="Masuk" googleLabel="Masuk dengan Google" />
      </AuthCard>
    </AuthLayout>
  )
}
