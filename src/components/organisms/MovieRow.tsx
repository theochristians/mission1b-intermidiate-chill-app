import { useRef } from 'react'
import type { Movie } from '../../data/movies'
import { IconButton } from '../atoms/IconButton'
import { ChevronLeftIcon, ChevronRightIcon } from '../atoms/Icon'
import { MovieCard } from '../molecules/MovieCard'

type MovieRowProps = {
  title: string
  movies: Movie[]
  variant?: 'portrait' | 'landscape'
}

export function MovieRow({ title, movies, variant = 'portrait' }: MovieRowProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = scroller.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section className="mx-auto w-full max-w-[1440px] py-5 sm:py-10">
      <h2 className="mb-5 px-5 text-xl font-bold sm:mb-8 sm:px-20 sm:text-[32px]">{title}</h2>
      <div className="relative">
        <div ref={scroller} className="no-scrollbar flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 py-1 sm:scroll-px-20 sm:gap-6 sm:px-20">
          {movies.map((m) => (
            <MovieCard key={m.id} movie={m} variant={variant} />
          ))}
        </div>
        <IconButton label="Sebelumnya" variant="dark" onClick={() => scroll(-1)} className="absolute left-14 top-1/2 hidden -translate-y-1/2 md:inline-flex">
          <ChevronLeftIcon size={20} />
        </IconButton>
        <IconButton label="Berikutnya" variant="dark" onClick={() => scroll(1)} className="absolute right-14 top-1/2 hidden -translate-y-1/2 md:inline-flex">
          <ChevronRightIcon size={20} />
        </IconButton>
      </div>
    </section>
  )
}
