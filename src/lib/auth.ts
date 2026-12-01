const USERS_KEY = 'chill:users'
const SESSION_KEY = 'chill:session'

type Users = Record<string, string>

const readUsers = (): Users => JSON.parse(localStorage.getItem(USERS_KEY) ?? '{}')

export function register(username: string, password: string): string | null {
  const users = readUsers()
  if (users[username]) return 'Username sudah digunakan'
  users[username] = password
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
  return null
}

export function login(username: string, password: string): string | null {
  const users = readUsers()
  if (!users[username]) return 'Akun tidak ditemukan. Silakan daftar terlebih dahulu.'
  if (users[username] !== password) return 'Kata sandi salah'
  localStorage.setItem(SESSION_KEY, username)
  return null
}

export const currentUser = () => localStorage.getItem(SESSION_KEY)
export const logout = () => localStorage.removeItem(SESSION_KEY)
