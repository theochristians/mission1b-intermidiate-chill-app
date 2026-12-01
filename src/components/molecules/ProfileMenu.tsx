import { useEffect, useRef, useState } from 'react'
import { ChevronDownIcon, LogOutIcon, StarIcon, UserIcon } from '../atoms/Icon'

type ProfileMenuProps = { username: string; onLogout: () => void }

export function ProfileMenu({ username, onLogout }: ProfileMenuProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const items = [
    { label: 'Profil Saya', icon: <UserIcon size={16} />, active: true },
    { label: 'Ubah Premium', icon: <StarIcon size={16} /> },
    { label: 'Keluar', icon: <LogOutIcon size={16} />, onClick: onLogout },
  ]

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full p-0.5 hover:bg-white/10"
      >
        <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-rose-600 text-xs font-black uppercase sm:size-10 sm:text-sm">
          {username.slice(0, 1) || 'U'}
        </span>
        <ChevronDownIcon size={18} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul role="menu" className="absolute right-0 top-full mt-2 w-44 animate-fade overflow-hidden rounded-md bg-[#181a1c]/95 py-1 shadow-xl ring-1 ring-white/10 backdrop-blur">
          <li className="truncate px-4 py-2 text-xs text-white/50">@{username}</li>
          {items.map((item) => (
            <li key={item.label} role="none">
              <button
                role="menuitem"
                type="button"
                onClick={() => {
                  setOpen(false)
                  item.onClick?.()
                }}
                className={`flex w-full items-center gap-3 px-4 py-2.5 text-sm hover:bg-white/10 ${item.active ? 'text-[#3254ff]' : 'text-white'}`}
              >
                {item.icon}
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
