import { Logo } from '../atoms/Logo'
import { ProfileMenu } from '../molecules/ProfileMenu'

type NavbarProps = { username: string; onLogout: () => void }

const links = ['Series', 'Film', 'Daftar Saya']

export function Navbar({ username, onLogout }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-[#181a1c] to-[#181a1c]/80 backdrop-blur-sm">
      <nav className="mx-auto flex h-14 max-w-[1440px] items-center gap-4 px-5 sm:h-[94px] sm:gap-20 sm:px-20">
        <a href="#/home" aria-label="Beranda">
          <Logo size="sm" compactOnMobile />
        </a>
        <ul className="flex items-center gap-4 text-[10px] sm:gap-20 sm:text-lg">
          {links.map((l) => (
            <li key={l}>
              <a href="#/home" className="text-white/90 transition-colors hover:text-white">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto">
          <ProfileMenu username={username} onLogout={onLogout} />
        </div>
      </nav>
    </header>
  )
}
