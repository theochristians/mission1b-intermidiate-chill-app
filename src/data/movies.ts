export type Movie = {
  id: string
  title: string
  poster: string
  backdrop: string
  rating: number
  age: string
  duration: string
  genres: string[]
  badge?: 'episode' | 'top10'
}

const img = (id: string, w = 600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const images = {
  hero: img('1667386429414-bf996305e942', 1920),
  loginBg: img('1766844649143-af98d71e346b', 1920),
  registerBg: img('1774619755413-7c31ab3aabc3', 1920),
}

const posters = [
  '1701275998609-119e2c09f443',
  '1715305278832-4e4a15d1a083',
  '1773592606902-6e0a0cc9fc47',
  '1554875032-2de0215e64c5',
  '1553027267-447bbee1bec1',
  '1549144277-47d96d572dc4',
  '1547355389-415ff8bbc047',
  '1748621708028-93f287591643',
  '1756277623973-3717bc2d4427',
  '1542416409-400da26855b5',
  '1786475319007-b7df335650fb',
  '1790619372499-9ba4e6f68e82',
  '1535913917396-518c020c6a1f',
  '1618285545010-a44e4ffcd45b',
  '1718061474357-1511b1934a17',
  '1762541693135-fb989de961e1',
]

const backdrops = [
  '1661124280301-ca0e33ceb438',
  '1633885274919-04b5af171f8c',
  '1629278357549-b413116d211c',
  '1714972593463-3beecd6f7c1c',
  '1743431267979-43ace055f121',
  '1719413048888-b66179deb254',
  '1695114584354-13e1910d491b',
  '1763510385683-6374fac8df54',
  '1599060052009-24d6d0b0161c',
  '1535391879778-3bae11d29a24',
  '1672872476232-da16b45c9001',
  '1600998837340-4887228e311f',
  '1508379043908-b44918f7a439',
  '1559631309-9ed661c193ae',
]

const seed: Array<Omit<Movie, 'id' | 'poster' | 'backdrop'>> = [
  { title: 'Kabut Senja', rating: 4.5, age: '13+', duration: '2j 33m', genres: ['Drama', 'Misteri', 'Romantis'] },
  { title: 'Jalan Pulang', rating: 4.2, age: '13+', duration: '1j 58m', genres: ['Drama', 'Keluarga'], badge: 'episode' },
  { title: 'Gemerlap', rating: 4.6, age: '17+', duration: '2j 05m', genres: ['Thriller', 'Musik'], badge: 'top10' },
  { title: 'Sang Penjaga', rating: 4.4, age: '13+', duration: '2j 12m', genres: ['Aksi', 'Kriminal'] },
  { title: 'Tatapan Terakhir', rating: 4.1, age: '17+', duration: '1j 47m', genres: ['Thriller', 'Misteri'], badge: 'top10' },
  { title: 'Merah Kota', rating: 3.9, age: '13+', duration: '1j 52m', genres: ['Drama', 'Romantis'], badge: 'episode' },
  { title: 'Langit Tujuh', rating: 4.7, age: 'SU', duration: '1j 40m', genres: ['Fantasi', 'Petualangan'] },
  { title: 'Pemancing Malam', rating: 4.0, age: '13+', duration: '1j 35m', genres: ['Drama', 'Komedi'] },
  { title: 'Jendela Pagi', rating: 4.3, age: '13+', duration: '2j 01m', genres: ['Romantis', 'Drama'], badge: 'top10' },
  { title: 'Neon Raya', rating: 4.5, age: '17+', duration: '2j 20m', genres: ['Sains & Alam', 'Aksi'] },
  { title: 'Hujan di Chongqing', rating: 4.2, age: '13+', duration: '1j 49m', genres: ['Romantis', 'Perang'], badge: 'episode' },
  { title: 'Menara Cahaya', rating: 4.8, age: '17+', duration: '2j 28m', genres: ['Sains & Alam', 'Thriller'], badge: 'top10' },
  { title: 'Lorong Waktu', rating: 3.8, age: '13+', duration: '1j 55m', genres: ['Fantasi', 'Misteri'] },
  { title: 'Jembatan Kayu', rating: 4.1, age: 'SU', duration: '1j 30m', genres: ['Keluarga', 'Anime'] },
  { title: 'Puncak Berkabut', rating: 4.4, age: '13+', duration: '2j 10m', genres: ['Petualangan', 'Drama'] },
  { title: 'Layar Terakhir', rating: 4.6, age: '13+', duration: '2j 15m', genres: ['Drama', 'Komedi', 'Romantis'] },
]

export const movies: Movie[] = seed.map((m, i) => ({
  ...m,
  id: `m${i}`,
  poster: img(posters[i % posters.length], 400),
  backdrop: img(backdrops[i % backdrops.length], 700),
}))

const rotate = (offset: number, count = 10) =>
  Array.from({ length: count }, (_, i) => movies[(i + offset) % movies.length])

export const continueWatching = rotate(0, 8).map((m, i) => ({ ...m, poster: m.backdrop, badge: i === 1 ? ('episode' as const) : undefined }))
export const topRated = rotate(3)
export const trending = rotate(7).map((m) => ({ ...m, badge: 'top10' as const }))
export const newReleases = rotate(11)

export const footerGenres = [
  'Aksi', 'Anak-anak', 'Anime', 'Britania', 'Drama', 'Fantasi Ilmiah & Fantasi',
  'Kejahatan', 'KDrama', 'Komedi', 'Petualangan', 'Perang', 'Romantis', 'Sains & Alam', 'Thriller',
]
export const footerHelp = ['FAQ', 'Kontak Kami', 'Privasi', 'Syarat & Ketentuan']
