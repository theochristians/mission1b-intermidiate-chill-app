import { useState } from 'react'
import { Badge } from '../atoms/Badge'
import { Button } from '../atoms/Button'
import { IconButton } from '../atoms/IconButton'
import { InfoIcon, VolumeOffIcon, VolumeOnIcon } from '../atoms/Icon'

type HeroProps = { title: string; description: string; image: string; age: string }

export function Hero({ title, description, image, age }: HeroProps) {
  const [muted, setMuted] = useState(true)
  return (
    <section className="relative flex h-[225px] items-end overflow-hidden sm:h-[587px]">
      <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#181a1c] via-[#181a1c]/30 to-black/20" />
      <div className="relative mx-auto flex w-full max-w-[1440px] items-end gap-4 px-5 pb-6 sm:px-20 sm:pb-20">
        <div className="flex max-w-[668px] flex-col gap-2 sm:gap-5">
          <h1 className="text-2xl font-black sm:text-5xl">{title}</h1>
          <p className="line-clamp-2 text-xs text-white/90 sm:line-clamp-none sm:text-lg">{description}</p>
          <div className="mt-1 flex items-center gap-2 sm:gap-2.5">
            <Button variant="brand" size="sm">Mulai</Button>
            <Button variant="ghost" size="sm" icon={<InfoIcon size={16} />}>Selengkapnya</Button>
            <Badge variant="age" className="h-8 px-2.5 sm:h-10 sm:px-3">{age}</Badge>
          </div>
        </div>
        <IconButton label={muted ? 'Nyalakan suara' : 'Matikan suara'} onClick={() => setMuted((m) => !m)} className="ml-auto">
          {muted ? <VolumeOffIcon size={18} /> : <VolumeOnIcon size={18} />}
        </IconButton>
      </div>
    </section>
  )
}
