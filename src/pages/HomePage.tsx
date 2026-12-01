import { continueWatching, images, newReleases, topRated, trending } from '../data/movies'
import { Footer } from '../components/organisms/Footer'
import { Hero } from '../components/organisms/Hero'
import { MovieRow } from '../components/organisms/MovieRow'
import { Navbar } from '../components/organisms/Navbar'

type HomePageProps = { username: string; onLogout: () => void }

export function HomePage({ username, onLogout }: HomePageProps) {
  return (
    <div className="min-h-dvh bg-page">
      <Navbar username={username} onLogout={onLogout} />
      <main className="pt-14 sm:pt-[94px]">
        <Hero
          title="Duty After School"
          description="Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan, Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk siswa sekolah menengah. Mereka pun segera menjadi pejuang garis depan dalam perang."
          image={images.hero}
          age="18+"
        />
        <MovieRow title="Melanjutkan Tonton Film" movies={continueWatching} variant="landscape" />
        <MovieRow title="Top Rating Film dan Series Hari ini" movies={topRated} />
        <MovieRow title="Film Trending" movies={trending} />
        <MovieRow title="Rilis Baru" movies={newReleases} />
      </main>
      <Footer />
    </div>
  )
}
