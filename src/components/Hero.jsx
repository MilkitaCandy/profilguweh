import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'JOURNEY', href: '#journey' },
  { label: 'GALLERY', href: '#gallery' },
  { label: 'FILMS', href: '#films' },
  { label: 'ABOUT', href: '#about' },
]

const STRIPS = [
  {
    id: 'sunset',
    src: '/images/strip-left.avif',
    alt: 'Pemandangan pantai saat senja',
    fallback:
      'linear-gradient(180deg, #6E828E 0%, #D9A16C 32%, #F69A28 52%, #5F5849 78%, #282B24 100%)',
  },
  {
    id: 'sky',
    src: '/images/strip-center.avif',
    alt: 'Langit biru cerah di atas pegunungan',
    fallback:
      'linear-gradient(180deg, #1E63B5 0%, #3E8CE0 38%, #8AC2F2 68%, #2C5E44 100%)',
  },
  {
    id: 'mist',
    src: '/images/strip-right.avif',
    alt: 'Pegunungan hijau berkabut',
    fallback:
      'linear-gradient(180deg, #74928D 0%, #9BB7AF 30%, #6D8F82 58%, #344F3E 82%, #1D2C22 100%)',
  },
]

const DOCK_ITEMS = [
  { id: 0, src: '/images/strip-left.avif', label: 'Senja', fallback: STRIPS[0].fallback },
  { id: 1, src: '/images/strip-center.avif', label: 'Langit', fallback: STRIPS[1].fallback },
  { id: 2, src: '/images/strip-right.avif', label: 'Kabut', fallback: STRIPS[2].fallback },
  {
    id: 3,
    src: '/images/hero-cutout.avif',
    label: 'Potret',
    fallback: 'linear-gradient(180deg, #60A5FA 0%, #EAB308 100%)',
  },
]

// Indeks pencarian — sesuaikan kalau judul film / lagu / konten kamu berubah
const SEARCH_ITEMS = [
  // Section utama
  {
    title: 'Home — Personal Archive',
    category: 'SECTION',
    meta: 'VOL. 01',
    href: '#home',
    keywords: 'beranda awal hero abimanyu arsip pribadi',
  },
  {
    title: 'Momen Kecil — Pagi di dataran tinggi',
    category: 'JOURNEY',
    meta: '01 / CATATAN',
    href: '#journey',
    keywords: 'jawa tengah kabut catatan lapangan perjalanan',
  },
  {
    title: 'Galeri Strip',
    category: 'GALLERY',
    meta: '02 / 5 FOTO',
    href: '#gallery',
    keywords: 'air asin jendela langit jejak kios polaroid kutipan',
  },
  {
    title: 'Film Favorit',
    category: 'FILMS',
    meta: '03 / 8 FILM',
    href: '#films',
    keywords: 'daftar tonton bioskop poster cinema',
  },
  {
    title: 'Archive Picks & Music Player',
    category: 'COLLECTION',
    meta: '04 / EDISI 07',
    href: '#collection',
    keywords: 'musik lagu mp3 playlist 2112 cetak foto jurnal kain pantai',
  },
  {
    title: 'About, Kontak & Sosmed',
    category: 'ABOUT',
    meta: '05 / KONTAK',
    href: '#about',
    keywords: 'instagram letterboxd tiktok palet cerita hubungi fais abimanyu',
  },

  // Film Favorit
  { title: 'Perfect Days', category: 'FILM', meta: 'DRAMA • 2023', href: '#films', keywords: 'film jepang tokyo' },
  { title: 'Past Lives', category: 'FILM', meta: 'ROMANSA • 2023', href: '#films', keywords: 'film romansa drama' },
  { title: 'Spirited Away', category: 'FILM', meta: 'ANIMASI • 2001', href: '#films', keywords: 'ghibli anime animasi' },
  { title: 'The Grand Budapest Hotel', category: 'FILM', meta: 'KOMEDI • 2014', href: '#films', keywords: 'wes anderson komedi' },
  { title: 'In the Mood for Love', category: 'FILM', meta: 'ROMANSA • 2000', href: '#films', keywords: 'wong kar wai romansa' },
  { title: 'The Secret Life of Walter Mitty', category: 'FILM', meta: 'PETUALANGAN • 2013', href: '#films', keywords: 'travel petualangan' },
  { title: 'Aftersun', category: 'FILM', meta: 'DRAMA • 2022', href: '#films', keywords: 'film drama liburan' },
  { title: 'Arrival', category: 'FILM', meta: 'FIKSI ILMIAH • 2016', href: '#films', keywords: 'sci-fi fiksi ilmiah alien' },

  // Musik & Tautan
  { title: 'Track 01 — Archive Mix', category: 'MUSIK', meta: 'PLAYER', href: '#collection', keywords: 'audio lagu play' },
  { title: 'Track 02 — Night Drive', category: 'MUSIK', meta: 'PLAYER', href: '#collection', keywords: 'audio lagu play' },
  { title: 'Instagram / Letterboxd / TikTok', category: 'SOSMED', meta: 'TAUTAN', href: '#about', keywords: 'follow kontak link' },
]

export default function Hero() {
  const heroRef = useRef(null)
  const searchInputRef = useRef(null)
  const [imgError, setImgError] = useState({})
  const [activeThumb, setActiveThumb] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const markError = (key) => {
    setImgError((prev) => ({ ...prev, [key]: true }))
  }

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return SEARCH_ITEMS.slice(0, 6)
    return SEARCH_ITEMS.filter((item) => {
      const haystack = `${item.title} ${item.category} ${item.meta} ${item.keywords}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [searchQuery])

  const openSearch = () => {
    setMenuOpen(false)
    setSearchOpen(true)
  }

  const closeSearch = () => {
    searchInputRef.current?.blur()
    setSearchOpen(false)
    setSearchQuery('')
  }

  const handleNavigate = (href) => {
    searchInputRef.current?.blur()
    setMenuOpen(false)
    setSearchOpen(false)
    setSearchQuery('')

    setTimeout(() => {
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 60)
  }

  // Kunci scroll halaman saat menu / modal search terbuka
  useEffect(() => {
    if (!menuOpen && !searchOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [menuOpen, searchOpen])

  // Fokus otomatis ke input search & dukungan tombol ESC
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40)
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [searchOpen])

  useGSAP(
    () => {
      // Animasi masuk berurutan
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero-strip', {
        scale: 1.07,
        opacity: 0,
        duration: 1.0,
        stagger: 0.08,
      })
        .from('.hero-title', { y: 80, opacity: 0, duration: 0.9 }, '-=0.65')
        .from('.hero-cutout', { y: 55, opacity: 0, duration: 0.85 }, '-=0.55')
        .from(
          '.hero-ui',
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.05,
            clearProps: 'transform,opacity',
          },
          '-=0.5'
        )

      // Parallax saat di-scroll ke bawah
      gsap.to('.hero-title-parallax', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to('.hero-cutout-parallax', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Mouse depth parallax (khusus perangkat pointer/desktop)
      const mm = gsap.matchMedia()
      mm.add('(pointer: fine)', () => {
        const moveTitle = gsap.quickTo('.hero-title-parallax', 'x', {
          duration: 0.6,
          ease: 'power2.out',
        })
        const moveCutout = gsap.quickTo('.hero-cutout-parallax', 'x', {
          duration: 0.5,
          ease: 'power2.out',
        })

        const handleMouseMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5
          moveTitle(nx * -22)
          moveCutout(nx * 14)
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
      })
    },
    { scope: heroRef }
  )

  return (
    <>
      <div ref={heroRef} className="relative">
        {/* Navbar Floating Pill (di luar overflow-hidden agar fixed aman di mobile) */}
        <header className="hero-ui pointer-events-none fixed top-5 right-0 left-0 z-40 flex items-center justify-center px-5 sm:top-7 sm:px-8">
          <nav className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/55 bg-black/15 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={openSearch}
              className="cursor-pointer touch-manipulation rounded-full bg-white px-4 py-2 text-[11px] font-bold tracking-[0.12em] text-[#111311] transition hover:bg-[#D2FF00] sm:py-1.5"
            >
              SEARCH
            </button>

            <div className="hidden items-center gap-1 pr-3 pl-2 md:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-white/95 transition hover:bg-white/15 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Tombol bulat kanan atas */}
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false)
              setMenuOpen((prev) => !prev)
            }}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            className="pointer-events-auto absolute right-5 flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/65 bg-black/20 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white hover:text-[#111311] sm:right-8"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M4 9h16M4 15h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </header>

        <section
          id="home"
          className="relative h-[100dvh] min-h-[640px] w-full overflow-hidden select-none"
        >
          {/* 1. Background 3 Strip Vertikal */}
          <div className="absolute inset-0 z-0 grid grid-cols-3">
            {STRIPS.map((strip, idx) => {
              const isHighlighted = activeThumb === idx
              return (
                <div
                  key={strip.id}
                  className="hero-strip relative h-full w-full overflow-hidden transition-[filter] duration-500"
                  style={{
                    background: strip.fallback,
                    filter:
                      activeThumb < 3 && !isHighlighted
                        ? 'brightness(0.86)'
                        : 'brightness(1)',
                  }}
                >
                  {!imgError[strip.id] && (
                    <img
                      src={strip.src}
                      alt={strip.alt}
                      onError={() => markError(strip.id)}
                      className="h-full w-full object-cover object-center"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35" />
                </div>
              )
            })}
          </div>

          {/* 2. Meta Info Atas Kiri & Kanan */}
          <div className="hero-ui pointer-events-none absolute top-20 right-5 left-5 z-20 flex items-center justify-between text-[10px] font-medium tracking-[0.18em] text-white/90 uppercase sm:top-24 sm:right-10 sm:left-10 sm:text-[11px]">
            <div className="flex items-center gap-2 drop-shadow-sm">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full border border-white/80" />
                <span className="h-2 w-2 rounded-full border border-white/80" />
                <span className="h-2 w-2 rounded-full border border-white/80" />
              </span>
              <span className="opacity-70">/</span>
              <span>ARSIP PRIBADI</span>
            </div>

            <div className="drop-shadow-sm">
              <span>VOL. 01</span>
              <span className="mx-1.5 opacity-70">/</span>
              <span>INDONESIA</span>
            </div>
          </div>

          {/* 3. Tipografi Raksasa (di belakang potret cutout) */}
          <div className="pointer-events-none absolute inset-x-0 top-[24%] z-10 flex justify-center sm:top-[20%]">
            <div className="hero-title-parallax">
              <h1 className="hero-title font-display text-center text-[clamp(4.4rem,20.5vw,19.5rem)] leading-[0.84] tracking-[-0.015em] text-white uppercase drop-shadow-[0_12px_36px_rgba(0,0,0,0.16)]">
                ABIMANYU
              </h1>
            </div>
          </div>

          {/* 4. Potret Cutout Transparan (layer depan) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
            <div className="hero-cutout-parallax flex items-end justify-center">
              <div className="hero-cutout flex h-[74dvh] max-h-[760px] items-end justify-center sm:h-[82dvh]">
                {!imgError['cutout'] ? (
                  <img
                    src="/images/hero-cutout.avif"
                    alt="Potret utama"
                    onError={() => markError('cutout')}
                    className="h-full w-auto max-w-[92vw] object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.3)]"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-end pb-28 sm:pb-32">
                    <svg
                      viewBox="0 0 260 360"
                      className="h-[52vh] max-h-[460px] w-auto text-white/25 drop-shadow-[0_16px_30px_rgba(0,0,0,0.22)]"
                      fill="currentColor"
                    >
                      <circle cx="130" cy="76" r="46" />
                      <path d="M52 360C52 245 78 158 130 158C182 158 208 245 208 360H52Z" />
                    </svg>
                    <span className="-mt-12 rounded-full border border-white/40 bg-black/30 px-3.5 py-1 text-[10px] tracking-[0.12em] text-white/90 uppercase backdrop-blur-md">
                      Taruh public/images/hero-cutout.avif
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 5. Bottom Micro Copy & Dock 4 Thumbnail */}
          <div className="hero-ui pointer-events-none absolute right-5 bottom-5 left-5 z-30 flex flex-col items-center justify-between gap-4 sm:right-10 sm:bottom-8 sm:left-10 md:flex-row md:items-end">
            <p className="hidden text-[10px] leading-[1.45] font-semibold tracking-[0.14em] text-white/95 uppercase drop-shadow md:block">
              CATATAN DARI
              <br />
              HARI-HARI BIASA.
            </p>

            <div className="pointer-events-auto flex items-center gap-1.5 rounded-[22px] border border-white/75 bg-black/15 p-1.5 backdrop-blur-md">
              {DOCK_ITEMS.map((item) => {
                const isActive = activeThumb === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveThumb(item.id)}
                    title={item.label}
                    style={{ background: item.fallback }}
                    className={`relative h-12 w-12 cursor-pointer overflow-hidden rounded-[14px] transition-all duration-300 sm:h-14 sm:w-14 ${
                      isActive
                        ? 'scale-105 ring-2 ring-white ring-offset-1 ring-offset-black/20'
                        : 'opacity-85 hover:scale-105 hover:opacity-100'
                    }`}
                  >
                    {!imgError[`dock-${item.id}`] && (
                      <img
                        src={item.src}
                        alt={item.label}
                        onError={() => markError(`dock-${item.id}`)}
                        className="h-full w-full object-cover object-top"
                      />
                    )}
                  </button>
                )
              })}

              <a
                href="#journey"
                aria-label="Lihat galeri lebih lanjut"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/75 bg-white/10 text-white transition hover:scale-105 hover:border-[#D2FF00] hover:bg-[#D2FF00] hover:text-[#111311] sm:h-11 sm:w-11"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </a>
            </div>

            <a
              href="#journey"
              className="pointer-events-auto flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] text-white/95 uppercase drop-shadow transition hover:text-[#D2FF00]"
            >
              <span>GULIR UNTUK MENJELAJAH</span>
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 animate-bounce"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </section>
      </div>

      {/* Overlay Menu Fullscreen */}
      {menuOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#111311]/95 px-6 backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Tutup menu"
            className="absolute top-6 right-6 flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-[#D2FF00] hover:text-[#111311]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>

          <nav className="flex flex-col items-center gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavigate(link.href)}
                className="font-display cursor-pointer text-5xl tracking-wide text-white uppercase transition hover:scale-105 hover:text-[#D2FF00] sm:text-7xl"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      )}

      {/* Modal Search Interaktif */}
      {searchOpen && (
        <div
          data-lenis-prevent
          onClick={closeSearch}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-16 backdrop-blur-sm sm:pt-28"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/25 bg-[#141714]/95 text-white shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-white/15 px-4 py-3.5 sm:px-5">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0 text-[#D2FF00]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>

              <input
                ref={searchInputRef}
                autoFocus
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filteredResults.length > 0) {
                    handleNavigate(filteredResults[0].href)
                  }
                }}
                placeholder="Cari film, section, lagu, atau sosmed..."
                className="w-full select-text bg-transparent text-base text-white placeholder-white/50 outline-none sm:text-sm"
              />

              <button
                type="button"
                onClick={closeSearch}
                aria-label="Tutup pencarian"
                className="flex h-8 w-8 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/25 text-white/80 transition hover:border-[#D2FF00] hover:bg-[#D2FF00] hover:text-[#111311]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div
              data-lenis-prevent
              className="max-h-[55dvh] overflow-y-auto overscroll-contain p-2.5 sm:p-3"
            >
              <p className="px-2.5 pb-2 text-[10px] font-semibold tracking-[0.14em] text-white/45 uppercase">
                {searchQuery.trim()
                  ? `HASIL (${filteredResults.length})`
                  : 'PINTASAN CEPAT'}
              </p>

              {filteredResults.length > 0 ? (
                <ul className="flex flex-col gap-1">
                  {filteredResults.map((item) => (
                    <li key={`${item.category}-${item.title}`}>
                      <button
                        type="button"
                        onClick={() => handleNavigate(item.href)}
                        className="flex w-full cursor-pointer touch-manipulation items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/10 active:bg-white/15"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-medium text-white">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[10px] tracking-[0.12em] text-white/50 uppercase">
                            {item.meta}
                          </p>
                        </div>

                        <span className="shrink-0 rounded-full border border-white/20 px-2.5 py-0.5 text-[9.5px] font-bold tracking-[0.1em] text-[#D2FF00] uppercase">
                          {item.category}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-3 py-8 text-center text-xs text-white/55">
                  Tidak ada hasil untuk “{searchQuery}”. Coba ketik{' '}
                  <span className="text-white/85">film</span>,{' '}
                  <span className="text-white/85">musik</span>, atau{' '}
                  <span className="text-white/85">galeri</span>.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}