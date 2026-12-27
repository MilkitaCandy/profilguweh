import { useEffect, useRef, useState } from 'react'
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

export default function Hero() {
  const heroRef = useRef(null)
  const [imgError, setImgError] = useState({})
  const [activeThumb, setActiveThumb] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const markError = (key) => {
    setImgError((prev) => ({ ...prev, [key]: true }))
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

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
          '.hero-tag-anim',
          {
            scale: 0.72,
            y: 20,
            opacity: 0,
            duration: 0.65,
            ease: 'back.out(1.7)',
          },
          '-=0.45'
        )
        .from('.hero-ui', { y: 16, opacity: 0, duration: 0.55, stagger: 0.05 }, '-=0.5')

      // Parallax saat di-scroll ke bawah
      gsap.to('.hero-title-parallax', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to('.hero-cutout-parallax', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to('.hero-tag-parallax', {
        yPercent: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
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
        const moveTag = gsap.quickTo('.hero-tag-parallax', 'x', {
          duration: 0.45,
          ease: 'power2.out',
        })

        const handleMouseMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5
          moveTitle(nx * -22)
          moveCutout(nx * 14)
          moveTag(nx * 26)
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
      })
    },
    { scope: heroRef }
  )

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-screen min-h-[680px] w-full overflow-hidden select-none"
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
              {/* Lapisan gelap halus agar teks putih selalu terbaca */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35" />
            </div>
          )
        })}
      </div>

      {/* 2. Navbar Floating Pill */}
      <header className="hero-ui pointer-events-none fixed top-5 right-0 left-0 z-40 flex items-center justify-center px-5 sm:top-7 sm:px-8">
        <nav className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/55 bg-black/15 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="cursor-pointer rounded-full bg-white px-4 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#111311] transition hover:bg-[#D2FF00]"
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
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          className="pointer-events-auto absolute right-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/65 bg-black/20 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white hover:text-[#111311] sm:right-8"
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

      {/* 3. Meta Info Atas Kiri & Kanan */}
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

      {/* 4. Tipografi Raksasa (di belakang potret cutout) */}
      <div className="pointer-events-none absolute inset-x-0 top-[24%] z-10 flex justify-center sm:top-[20%]">
        <div className="hero-title-parallax">
          <h1 className="hero-title font-display text-center text-[clamp(4.4rem,20.5vw,19.5rem)] leading-[0.84] tracking-[-0.015em] text-white uppercase drop-shadow-[0_12px_36px_rgba(0,0,0,0.16)]">
            ABIMANYU
          </h1>
        </div>
      </div>

      {/* 5. Potret Cutout Transparan (layer depan) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
        <div className="hero-cutout-parallax flex items-end justify-center">
          <div className="hero-cutout flex h-[74vh] max-h-[760px] items-end justify-center sm:h-[82vh]">
            {!imgError['cutout'] ? (
              <img
                src="/images/hero-cutout.avif"
                alt="Potret utama"
                onError={() => markError('cutout')}
                className="h-full w-auto max-w-[92vw] object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.3)]"
              />
            ) : (
              /* Fallback siluet rapi sebelum file hero-cutout.png ditambahkan */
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
                  Taruh public/images/hero-cutout.png
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 6. Label Miring Lime "Personal Archive" */}
      <div className="pointer-events-none absolute right-[5%] bottom-[27%] z-30 sm:right-[11%] sm:bottom-[31%] md:right-[13%]">
        <div className="hero-tag-parallax">
          <div className="hero-tag-anim">
            <div className="-rotate-6 bg-[#D2FF00] px-5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.22)] sm:px-8 sm:py-3">
              <span className="font-script block text-[2rem] leading-none font-bold whitespace-nowrap text-[#111311] sm:text-[3rem] md:text-[3.4rem]">
                Personal Archive
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 7. Bottom Micro Copy & Dock 4 Thumbnail */}
      <div className="hero-ui pointer-events-none absolute right-5 bottom-5 left-5 z-30 flex flex-col items-center justify-between gap-4 sm:right-10 sm:bottom-8 sm:left-10 md:flex-row md:items-end">
        {/* Kiri bawah */}
        <p className="hidden text-[10px] leading-[1.45] font-semibold tracking-[0.14em] text-white/95 uppercase drop-shadow md:block">
          CATATAN DARI
          <br />
          HARI-HARI BIASA.
        </p>

        {/* Tengah: Dock Thumbnail */}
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/75 bg-white/10 text-white transition hover:scale-105 hover:bg-[#D2FF00] hover:border-[#D2FF00] hover:text-[#111311] sm:h-11 sm:w-11"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
          </a>
        </div>

        {/* Kanan bawah */}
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

      {/* Overlay Menu Fullscreen */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#111311]/95 px-6 backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Tutup menu"
            className="absolute top-6 right-6 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-[#D2FF00] hover:text-[#111311]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>

          <nav className="flex flex-col items-center gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-5xl tracking-wide text-white uppercase transition hover:scale-105 hover:text-[#D2FF00] sm:text-7xl"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Modal Search */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-28 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-white/30 bg-[#111311]/90 p-5 text-white shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-white/20 pb-3">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#D2FF00]" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari catatan, film, atau perjalanan..."
                className="w-full bg-transparent text-sm text-white placeholder-white/50 outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="cursor-pointer rounded-md border border-white/25 px-2 py-0.5 text-[10px] tracking-wider text-white/75 uppercase hover:text-white"
              >
                ESC
              </button>
            </div>
            <p className="mt-3 text-xs text-white/55">
              {searchQuery
                ? `Belum ada indeks data untuk "${searchQuery}" — hubungkan ke daftar konten nanti.`
                : 'Coba ketik kata kunci section atau judul arsip.'}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}