import { useState } from 'react'
import { footerGenres, footerHelp } from '../../data/movies'
import { Logo } from '../atoms/Logo'
import { ChevronRightIcon } from '../atoms/Icon'

function LinkList({ items, columns = 1 }: { items: string[]; columns?: number }) {
  return (
    <ul className="grid gap-x-7 gap-y-3 text-sm text-white/60" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, auto))`, gridAutoFlow: 'column', gridTemplateRows: `repeat(${Math.ceil(items.length / columns)}, auto)` }}>
      {items.map((i) => (
        <li key={i}>
          <a href="#/home" className="transition-colors hover:text-white">{i}</a>
        </li>
      ))}
    </ul>
  )
}

function MobileSection({ title, items }: { title: string; items: string[] }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between py-2 text-base">
        {title}
        <ChevronRightIcon size={20} className={`transition-transform ${open ? 'rotate-90' : ''}`} />
      </button>
      {open && <div className="animate-fade pb-3 pt-1"><LinkList items={items} columns={2} /></div>}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="mt-6 border-t border-white/15">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-8 sm:px-20 sm:py-14 md:flex-row md:justify-between">
        <div className="flex flex-col gap-5">
          <Logo size="md" />
          <p className="text-sm text-white/60">@2023 Chill All Rights Reserved.</p>
        </div>
        <div className="hidden gap-24 md:flex">
          <div className="flex flex-col gap-4">
            <h3 className="font-bold">Genre</h3>
            <LinkList items={footerGenres} columns={4} />
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-bold">Bantuan</h3>
            <LinkList items={footerHelp} />
          </div>
        </div>
        <div className="flex flex-col gap-2 md:hidden">
          <MobileSection title="Genre" items={footerGenres} />
          <MobileSection title="Bantuan" items={footerHelp} />
        </div>
      </div>
    </footer>
  )
}
