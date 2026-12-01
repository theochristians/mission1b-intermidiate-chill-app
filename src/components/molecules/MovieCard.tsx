import type { Movie } from '../../data/movies'
import { Badge } from '../atoms/Badge'
import { IconButton } from '../atoms/IconButton'
import { CheckIcon, ChevronDownIcon, PlayIcon, StarIcon } from '../atoms/Icon'

type MovieCardProps = {
  movie: Movie
  variant?: 'portrait' | 'landscape'
}

/*
 * The card keeps a fixed height and animates its width on hover (md+ pointer devices),
 * so it expands in place inside the flex row and pushes its neighbours aside.
 */
const sizeClass = {
  portrait:
    'h-[142px] w-[95px] sm:h-[240px] sm:w-[160px] lg:h-[351px] lg:w-[234px] md:hover:w-[340px] lg:hover:w-[440px] md:focus-within:w-[340px] lg:focus-within:w-[440px]',
  landscape:
    'h-[169px] w-[300px] sm:h-[146px] sm:w-[260px] lg:h-[170px] lg:w-[302px] md:hover:w-[380px] lg:hover:w-[440px] md:focus-within:w-[380px] lg:focus-within:w-[440px]',
}

export function MovieCard({ movie, variant = 'portrait' }: MovieCardProps) {
  const isPortrait = variant === 'portrait'

  return (
    <article
      tabIndex={0}
      aria-label={movie.title}
      className={`group relative shrink-0 snap-start overflow-hidden rounded-md bg-surface outline-none transition-[width,box-shadow] duration-300 ease-out hover:shadow-[0_16px_40px_rgba(0,0,0,0.6)] hover:delay-150 focus-visible:ring-2 focus-visible:ring-white sm:rounded-lg ${sizeClass[variant]}`}
    >
      {/* Default state: poster */}
      <div className="absolute inset-0 transition-opacity duration-200 md:group-hover:opacity-0 md:group-hover:delay-150 md:group-focus-within:opacity-0">
        <img src={movie.poster} alt="" loading="lazy" className="size-full object-cover" />
        {isPortrait && movie.badge === 'episode' && <Badge variant="episode" className="absolute left-2 top-2 sm:left-4 sm:top-4" />}
        {isPortrait && movie.badge === 'top10' && <Badge variant="top10" className="absolute right-0 top-0 sm:right-3" />}
        {!isPortrait && movie.badge === 'episode' && <Badge variant="episode" className="absolute left-3 top-3" />}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/85 to-transparent p-2 pt-8 font-bold sm:p-4 sm:pt-10">
          <span className={`truncate ${isPortrait ? 'text-xs sm:text-sm' : 'text-sm sm:text-lg'}`}>{movie.title}</span>
          {!isPortrait && (
            <span className="flex shrink-0 items-center gap-1 text-xs font-normal sm:text-sm">
              <StarIcon size={14} /> {movie.rating}/5
            </span>
          )}
        </div>
      </div>

      {/* Expanded state: backdrop + details, revealed while the card widens */}
      <div className="invisible absolute inset-0 flex flex-col opacity-0 transition-opacity duration-200 md:group-hover:visible md:group-hover:opacity-100 md:group-hover:delay-200 md:group-focus-within:visible md:group-focus-within:opacity-100">
        <div className="relative min-h-0 flex-1">
          <img src={movie.backdrop} alt="" loading="lazy" className="size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181a1c] via-transparent to-transparent" />
          <span className="absolute bottom-1 left-4 right-4 truncate whitespace-nowrap font-bold lg:text-lg">{movie.title}</span>
        </div>
        <div className={`flex shrink-0 flex-col whitespace-nowrap bg-[#181a1c] px-4 ${isPortrait ? 'gap-2 py-3 lg:gap-3 lg:py-4' : 'gap-1.5 py-2'}`}>
          <div className="flex items-center gap-2">
            <IconButton label={`Putar ${movie.title}`} variant="solid" size="sm">
              <PlayIcon size={14} />
            </IconButton>
            <IconButton label="Tambah ke Daftar Saya" size="sm">
              <CheckIcon size={14} />
            </IconButton>
            {!isPortrait && (
              <span className="ml-2 flex items-center gap-1 text-xs text-white/80">
                <StarIcon size={12} /> {movie.rating}/5
              </span>
            )}
            <IconButton label="Info selengkapnya" size="sm" className="ml-auto">
              <ChevronDownIcon size={14} />
            </IconButton>
          </div>
          <div className="flex items-center gap-3 text-xs text-white/80 lg:text-sm">
            <Badge variant="age" className="bg-white/10 text-white">
              {movie.age}
            </Badge>
            <span className="font-bold">{movie.duration}</span>
            {!isPortrait && <span className="truncate text-white/60">{movie.genres.join(' • ')}</span>}
          </div>
          {isPortrait && (
            <ul className="flex items-center gap-2 overflow-hidden text-xs text-white/80 lg:text-sm">
              {movie.genres.map((g, i) => (
                <li key={g} className="flex items-center gap-2">
                  {i > 0 && <span className="size-1 rounded-full bg-white/50" aria-hidden />}
                  {g}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  )
}
