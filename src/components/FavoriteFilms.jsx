import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const FILMS = [
  {
    id: '01',
    indexLabel: '01 / 08',
    genre: 'Romance',
    title: 'Sore',
    year: '2025',
    src: '/images/film-01.webp',
    alt: 'Ilustrasi Sore',
    fallback:
      'linear-gradient(135deg, #275645 0%, #3F795B 38%, #1C3E9B 65%, #99B998 100%)',
    note: 'Jonathan dikejutkan oleh kemunculan Sore, wanita misterius yang mengaku sebagai istrinya dari masa depan. Sore datang untuk mengubah kebiasaan Jonathan sebelum terlambat, tetapi rahasia masa depan justru mengubah hidupnya.',
  },
  {
    id: '02',
    indexLabel: '02 / 08',
    genre: 'Romance',
    title: 'Your Name',
    year: '2016',
    src: '/images/film-02.jpg',
    alt: 'Ilustrasi YOUR NAME',
    fallback:
      'linear-gradient(180deg, #9886B0 0%, #E79B86 38%, #6D708E 65%, #1E2430 100%)',
    note: 'Dua remaja, seorang anak laki-laki dari kota Tokyo dan seorang gadis dari pedesaan Jepang, secara misterius mulai bertukar tubuh, menjalin hubungan yang membuat mereka saling mencari satu sama lain.',
  },
  {
    id: '03',
    indexLabel: '03 / 08',
    genre: 'Series Fantasy',
    title: 'Game of Thrones',
    year: '2011',
    src: '/images/film-03.jpg',
    alt: 'Ilustrasi Game of Thrones',
    fallback:
      'linear-gradient(180deg, #54819B 0%, #D99B58 40%, #2C5F7A 72%, #1B2936 100%)',
    note: 'Di benua mitos Westeros, beberapa keluarga kuat bertarung memperebutkan kendali atas Tujuh Kerajaan. Saat konflik meletus di kerajaan manusia, musuh kuno bangkit sekali lagi untuk mengancam mereka semua. Sementara itu, para pewaris terakhir dari dinasti yang baru saja digulingkan berencana untuk merebut kembali tanah air mereka dari seberang Laut Sempit.',
  },
  {
    id: '04',
    indexLabel: '04 / 08',
    genre: 'Fantasy',
    title: 'The Lord of the Rings',
    year: '2002',
    src: '/images/film-04.jpg',
    alt: 'Ilustrasi The Lord of the Rings',
    fallback:
      'linear-gradient(180deg, #E3D7DA 0%, #D48A9B 45%, #A64D63 75%, #4C2531 100%)',
    note: 'Seorang hobbit yang enggan mewarisi cincin terkutuk dan bergabung dengan delapan sahabatnya dalam sebuah misi berbahaya untuk menghancurkannya, kemudian menghadapi pengaruh buruk benda itu sendirian ketika persahabatan mereka retak akibat pengejaran dan godaan batin.',
  },
  {
    id: '05',
    indexLabel: '05 / 08',
    genre: 'Series Drama',
    title: 'Chernobyl',
    year: '2019',
    src: '/images/film-05.jpg',
    alt: 'Ilustrasi Chernobyl',
    fallback:
      'linear-gradient(135deg, #274D32 0%, #7F1D1D 45%, #B45309 75%, #1E110E 100%)',
    note: 'Pada bulan April 1986, kota Chernobyl di Uni Soviet mengalami salah satu bencana nuklir terburuk dalam sejarah umat manusia. Akibatnya, banyak pahlawan mempertaruhkan nyawa mereka di hari-hari, minggu-minggu, dan bulan-bulan berikutnya.',
  },
  {
    id: '06',
    indexLabel: '06 / 08',
    genre: 'Drama',
    title: 'Green Book',
    year: '2018',
    src: '/images/film-06.jpg',
    alt: 'Ilustrasi Green Book',
    fallback:
      'linear-gradient(180deg, #4376A3 0%, #2C8A99 42%, #7D8753 72%, #3D4238 100%)',
    note: 'Seorang penjaga keamanan keturunan Italia-Amerika dari kelas pekerja menjadi sopir bagi seorang pianis klasik Afrika-Amerika dalam tur keliling berbagai tempat pertunjukan di Amerika Selatan pada tahun 1960-an.',
  },
  {
    id: '07',
    indexLabel: '07 / 08',
    genre: 'Romcom',
    title: 'Forest Gump',
    year: '1994',
    src: '/images/film-07.jpg',
    alt: 'Ilustrasi Forest Gump',
    fallback:
      'linear-gradient(135deg, #1E7B9C 0%, #3BB2C9 45%, #EAB308 75%, #C9A173 100%)',
    note: 'Sejarah Amerika Serikat dari tahun 1950-an hingga 1970-an terungkap dari sudut pandang seorang pria Alabama dengan IQ 75, yang mendambakan bersatu kembali dengan kekasih masa kecilnya.',
  },
  {
    id: '08',
    indexLabel: '08 / 08',
    genre: 'Romance',
    title: 'The NoteBook',
    year: '2004',
    src: '/images/film-08.jpeg',
    alt: 'Ilustrasi The NoteBook',
    fallback:
      'linear-gradient(180deg, #8EA4AD 0%, #C9D2C8 35%, #5A6B70 62%, #2C3029 100%)',
    note: 'Seorang pria lanjut usia membacakan kepada seorang wanita penderita demensia kisah tentang dua kekasih muda yang kisah cintanya terancam oleh perbedaan kelas sosial mereka.',
  },
]

export default function FavoriteFilms() {
  const sectionRef = useRef(null)
  const [imgError, setImgError] = useState({})
  const [selectedFilm, setSelectedFilm] = useState(null)

  const markError = (id) => {
    setImgError((prev) => ({ ...prev, [id]: true }))
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedFilm(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useGSAP(
    () => {
      // Animasi masuk meta & header
      gsap.from('.films-head', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })

      // Reveal kartu bertahap
      gsap.from('.film-card-enter', {
        y: 42,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.films-grid',
          start: 'top 80%',
          once: true,
        },
      })

      // Parallax halus beda arah antara kolom ganjil & genap (desktop)
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        gsap.utils.toArray('.film-parallax').forEach((el) => {
          const offset = Number(el.dataset.parallax || 0)
          gsap.to(el, {
            y: offset,
            ease: 'none',
            scrollTrigger: {
              trigger: '.films-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          })
        })
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="films"
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-[#111311] px-5 pt-14 pb-20 text-[#F7F7F2] sm:px-10 sm:pt-20 sm:pb-24 lg:px-14"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Top Meta Bar */}
        <div className="films-head mb-6 flex items-center justify-between border-b border-white/10 pb-3.5 text-[10px] font-semibold tracking-[0.16em] uppercase sm:mb-8 sm:border-none sm:pb-0 sm:text-[11px]">
          <span className="text-[#D2FF00]">03 / FILMS</span>

          <div className="flex items-center gap-2 text-white/75">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full border border-white/60" />
              <span className="h-1.5 w-1.5 rounded-full border border-white/60" />
              <span className="h-1.5 w-1.5 rounded-full border border-white/60" />
            </span>
            <span className="opacity-45">/</span>
            <span>DAFTAR TONTON</span>
          </div>
        </div>

        {/* Heading Row */}
        <div className="films-head flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[clamp(3.3rem,8.5vw,6.8rem)] leading-[0.88] tracking-[-0.015em] text-[#F7F7F2] uppercase">
            FILM FAVORIT
          </h2>
          <p className="font-serif text-[1.15rem] italic text-[#F7F7F2]/78 sm:text-[1.4rem] md:pb-2">
            Cerita yang tinggal lebih lama.
          </p>
        </div>

        {/* Grid 4 Kolom Desktop (2 Mobile) — Staggered Naik-Turun */}
        <div className="films-grid mt-10 grid grid-cols-2 gap-x-3.5 gap-y-4 pb-10 sm:mt-14 sm:gap-5 sm:pb-12 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-6 lg:pb-16">
          {FILMS.map((film, idx) => {
            const isEven = idx % 2 === 1
            const isSelected = selectedFilm?.id === film.id
            const parallaxOffset = isEven ? 16 : -14

            return (
              /* Layer 1: Posisi staggered statis agar tinggi baris tidak molor */
              <div
                key={film.id}
                className={
                  isEven
                    ? 'translate-y-7 sm:translate-y-10 lg:translate-y-12'
                    : ''
                }
              >
                {/* Layer 2: Scroll parallax (desktop) */}
                <div
                  data-parallax={parallaxOffset}
                  className="film-parallax h-full"
                >
                  {/* Layer 3: Entrance reveal GSAP */}
                  <div className="film-card-enter h-full">
                    {/* Layer 4: Kartu interaktif + efek hover CSS */}
                    <button
                      type="button"
                      onClick={() => setSelectedFilm(film)}
                      className={`group flex h-full w-full cursor-pointer flex-col rounded-[10px] border bg-[#161916] p-2.5 text-left transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D2FF00] hover:bg-[#191D19] hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)] focus-visible:border-[#D2FF00] focus-visible:outline-none sm:rounded-[12px] sm:p-4 ${
                        isSelected ? 'border-[#D2FF00]' : 'border-[#2A2E2A]'
                      }`}
                    >
                      {/* Header Meta Kartu */}
                      <div className="mb-2.5 flex items-center justify-between gap-2 text-[8.5px] font-semibold tracking-[0.12em] uppercase sm:mb-3 sm:text-[10px]">
                        <span className="tabular-nums text-white/50">
                          {film.indexLabel}
                        </span>
                        <span className="truncate text-white/60">
                          {film.genre}
                        </span>
                      </div>

                     {/* Bingkai Poster Film */}
<div
  className="aspect-[2/3] w-full overflow-hidden rounded-[5px] sm:rounded-[6px]"
  style={{ background: film.fallback }}
>
                        {!imgError[film.id] && (
                          <img
                            src={film.src}
                            alt={film.alt}
                            loading="lazy"
                            onError={() => markError(film.id)}
                            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        )}
                      </div>

                      {/* Judul & Tahun */}
                      <div className="mt-3 flex flex-1 flex-col justify-between gap-3 sm:mt-4 sm:gap-4">
                        <h3 className="text-[0.88rem] leading-[1.3] font-semibold tracking-[-0.01em] text-[#F7F7F2] transition-colors group-hover:text-white sm:text-[1.02rem]">
                          {film.title}
                        </h3>
                        <span className="self-end text-[10px] font-bold tracking-[0.06em] text-[#D2FF00] tabular-nums sm:text-[11px]">
                          {film.year}
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Catatan Bawah */}
        <p className="films-head mt-2 text-[9px] font-medium tracking-[0.14em] text-white/45 uppercase sm:text-[10px]">
          08 Film & Series
        </p>
      </div>

{/* Modal Detail Film */}
{selectedFilm && (
  <div
    data-lenis-prevent
    onClick={() => setSelectedFilm(null)}
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="relative grid max-h-[90vh] w-full max-w-2xl grid-cols-1 overflow-y-auto rounded-[14px] border border-[#D2FF00]/65 bg-[#161916] text-[#F7F7F2] shadow-2xl sm:grid-cols-[240px_1fr]"
    >
      <button
        type="button"
        onClick={() => setSelectedFilm(null)}
        aria-label="Tutup detail film"
        className="absolute top-3 right-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/55 text-white backdrop-blur-sm transition hover:border-[#D2FF00] hover:bg-[#D2FF00] hover:text-[#111311]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
        </svg>
      </button>

      <div
        className="mx-auto mt-5 aspect-[2/3] w-44 overflow-hidden rounded-[8px] sm:mt-0 sm:w-full sm:rounded-none"
        style={{ background: selectedFilm.fallback }}
      >
        {!imgError[selectedFilm.id] && (
          <img
            src={selectedFilm.src}
            alt={selectedFilm.alt}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="flex flex-col justify-center p-5 sm:p-7 sm:pr-12">
        <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] uppercase">
          <span className="text-white/55">
            {selectedFilm.indexLabel} / {selectedFilm.genre}
          </span>
          <span className="font-bold text-[#D2FF00] tabular-nums">
            {selectedFilm.year}
          </span>
        </div>

        <h3 className="font-display mt-2 text-3xl tracking-tight text-white uppercase sm:text-4xl">
          {selectedFilm.title}
        </h3>

        <p className="mt-3 text-[13px] leading-[1.6] text-white/75">
          {selectedFilm.note}
        </p>
      </div>
    </div>
  </div>
)}
    </section>
  )
}