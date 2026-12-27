import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Opsional: tambahkan field handNote, location, date, atau story di tiap item
// kalau mau mengisi sisi belakang kartu saat dibalik (default pakai caption & alt).
const GALLERY_ITEMS = [
  {
    id: '01',
    caption: '01 / AFTER UTBK',
    src: '/images/strip-01.avif',
    alt: 'After kalah perang',
    fallback: 'linear-gradient(160deg, #1E4E5F 0%, #598E9A 55%, #DCE6E2 100%)',
    desktopPos: 'lg:mt-8 lg:-mr-3 lg:z-10',
    tilt: 'rotate-[-6deg] lg:rotate-[-8deg]',
    parallaxY: -22,
  },
  {
    id: '02',
    caption: '02 / SOLEHOT',
    src: '/images/strip-02.avif',
    alt: 'freindship',
    fallback: 'linear-gradient(160deg, #D98A3C 0%, #8C4727 55%, #2D241E 100%)',
    desktopPos: 'lg:mt-0 lg:mr-5 lg:z-20',
    tilt: 'rotate-[4deg] lg:rotate-[6deg]',
    parallaxY: 18,
  },
  {
    id: '03',
    caption: '03 / MY ISTRI',
    src: '/images/strip-03.avif',
    alt: 'apakah ini my kisah',
    fallback: 'linear-gradient(180deg, #2D73C4 0%, #7BB2E8 52%, #9EA658 100%)',
    desktopPos: 'lg:mt-9 lg:-mr-3 lg:z-10',
    tilt: 'rotate-[-3deg] lg:rotate-[-4deg]',
    parallaxY: -16,
  },
  {
    id: '04',
    caption: '04 / TIDUR',
    src: '/images/strip-04.avif',
    alt: 'Zzzzzz....',
    fallback: 'linear-gradient(180deg, #C7D3CC 0%, #6D8873 50%, #2C3D2D 100%)',
    desktopPos: 'lg:mt-2 lg:mr-4 lg:z-20',
    tilt: 'rotate-[5deg] lg:rotate-[6deg]',
    parallaxY: 24,
  },
  {
    id: '05',
    caption: '05 / LOP LOP MIE AYAM',
    src: '/images/strip-05.avif',
    alt: 'love mie ayam',
    fallback: 'linear-gradient(180deg, #4B7EA3 0%, #7E8C75 55%, #3C3227 100%)',
    desktopPos: 'lg:mt-6 lg:z-10',
    tilt: 'rotate-[-4deg] lg:rotate-[5deg]',
    parallaxY: -20,
  },
]

const DECK_TILTS = [-1.6, 1.4, -1.1, 1.8, -1.3]

export default function GalleryStrip() {
  const sectionRef = useRef(null)
  const activeCardRef = useRef(null)
  const directionRef = useRef(0)
  const touchStartRef = useRef(null)

  const [imgError, setImgError] = useState({})
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [isFlipped, setIsFlipped] = useState(false)

  const total = GALLERY_ITEMS.length
  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null
  const prevIndex = selectedIndex !== null ? (selectedIndex - 1 + total) % total : null
  const nextIndex = selectedIndex !== null ? (selectedIndex + 1) % total : null
  const prevItem = prevIndex !== null ? GALLERY_ITEMS[prevIndex] : null
  const nextItem = nextIndex !== null ? GALLERY_ITEMS[nextIndex] : null

  const markError = (id) => {
    setImgError((prev) => ({ ...prev, [id]: true }))
  }

  const openViewer = (idx) => {
    directionRef.current = 0
    setIsFlipped(false)
    setSelectedIndex(idx)
  }

  const closeViewer = useCallback(() => {
    setSelectedIndex(null)
    setIsFlipped(false)
  }, [])

  const handlePrev = useCallback(() => {
    directionRef.current = -1
    setIsFlipped(false)
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + total) % total))
  }, [total])

  const handleNext = useCallback(() => {
    directionRef.current = 1
    setIsFlipped(false)
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % total))
  }, [total])

  const jumpTo = (idx) => {
    if (selectedIndex === null || idx === selectedIndex) return
    directionRef.current = idx > selectedIndex ? 1 : -1
    setIsFlipped(false)
    setSelectedIndex(idx)
  }

  // Dukungan swipe kiri / kanan di HP
  const handleTouchStart = (e) => {
    const touch = e.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current) return
    const touch = e.changedTouches[0]
    const diffX = touchStartRef.current.x - touch.clientX
    const diffY = touchStartRef.current.y - touch.clientY
    touchStartRef.current = null

    if (Math.abs(diffX) > 48 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) handleNext()
      else handlePrev()
    }
  }

  // Kunci scroll halaman + kontrol keyboard
  useEffect(() => {
    if (selectedIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeViewer()
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, closeViewer, handleNext, handlePrev])

  // Animasi shuffle Polaroid saat berpindah foto
  useEffect(() => {
    if (selectedIndex === null || !activeCardRef.current) return
    const dir = directionRef.current
    const targetTilt = DECK_TILTS[selectedIndex % DECK_TILTS.length]

    gsap.fromTo(
      activeCardRef.current,
      {
        opacity: dir === 0 ? 0 : 0.45,
        x: dir * 68,
        y: dir === 0 ? 28 : 8,
        rotate: dir === 0 ? targetTilt - 4 : dir * 9,
        scale: dir === 0 ? 0.92 : 0.94,
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        rotate: targetTilt,
        scale: 1,
        duration: 0.42,
        ease: 'power3.out',
      }
    )
  }, [selectedIndex])

  useGSAP(
    () => {
      // Animasi masuk header
      gsap.from('.gallery-head', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })

      // Reveal kartu polaroid bertahap
      gsap.from('.gallery-card-enter', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 80%',
          once: true,
        },
      })

      // Reveal kartu kutipan
      gsap.from('.gallery-quote-enter', {
        y: 35,
        scale: 0.92,
        opacity: 0,
        duration: 0.75,
        ease: 'back.out(1.6)',
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 68%',
          once: true,
        },
      })

      // Parallax beda kecepatan tiap kartu saat scroll (desktop)
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        gsap.utils.toArray('.gallery-parallax').forEach((el) => {
          const offset = Number(el.dataset.parallax || 0)
          gsap.to(el, {
            y: offset,
            ease: 'none',
            scrollTrigger: {
              trigger: '.gallery-grid',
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
    <>
      <section
        id="gallery"
        ref={sectionRef}
        className="relative w-full overflow-x-clip bg-[#F7F7F2] px-5 pt-4 pb-28 text-[#111311] sm:px-10 sm:pb-36 lg:px-14"
      >
        <div className="mx-auto max-w-[1360px]">
          {/* Top Meta Bar */}
          <div className="gallery-head mb-6 flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-[#111311]/70 uppercase sm:mb-8 sm:text-[11px]">
            <span>02 / GALLERY</span>

            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full border border-[#111311]/60" />
                <span className="h-1.5 w-1.5 rounded-full border border-[#111311]/60" />
                <span className="h-1.5 w-1.5 rounded-full border border-[#111311]/60" />
              </span>
              <span className="opacity-45">/</span>
              <span>LEMBAR KONTAK</span>
            </div>
          </div>

          {/* Heading Row */}
          <div className="gallery-head flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-[clamp(3.2rem,8.5vw,6.8rem)] leading-[0.88] tracking-[-0.015em] text-[#111311] uppercase">
              GALERI STRIP
            </h2>
            <p className="font-serif text-[1.2rem] italic text-[#111311]/85 sm:text-[1.45rem] md:pb-2">
              Lima bingkai, lima cara mengingat.
            </p>
          </div>

          {/* Deretan 5 Bingkai Foto Polaroid + Kartu Kutipan */}
          <div className="gallery-grid relative mt-12 sm:mt-16 lg:mt-20">
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:flex lg:items-start lg:justify-center lg:gap-0">
              {GALLERY_ITEMS.map((item, idx) => (
                <div
                  key={item.id}
                  data-parallax={item.parallaxY}
                  className={`gallery-parallax gallery-card-enter relative hover:z-40 ${item.desktopPos} lg:w-[21.5%] lg:max-w-[275px]`}
                >
                  <button
                    type="button"
                    onClick={() => openViewer(idx)}
                    aria-label={`Buka foto ${item.caption}`}
                    className={`group block w-full cursor-pointer touch-manipulation bg-white p-2.5 pb-6 text-left shadow-[0_14px_34px_rgba(17,19,17,0.12)] transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-[#111311] sm:p-3 sm:pb-7 ${item.tilt} hover:-translate-y-3 hover:scale-[1.06] hover:rotate-0 hover:shadow-[0_24px_50px_rgba(17,19,17,0.2)]`}
                  >
                    <span
                      className="block aspect-[3/4] w-full overflow-hidden"
                      style={{ background: item.fallback }}
                    >
                      {!imgError[item.id] && (
                        <img
                          src={item.src}
                          alt={item.alt}
                          onError={() => markError(item.id)}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      )}
                    </span>

                    <span className="mt-3 block text-[9px] font-semibold tracking-[0.12em] text-[#111311]/75 uppercase sm:text-[10px]">
                      {item.caption}
                    </span>
                  </button>
                </div>
              ))}
            </div>

            {/* Kartu Kutipan Miring dengan Highlight Lime */}
            <div
              data-parallax="-28"
              className="gallery-parallax gallery-quote-enter relative z-30 mx-auto mt-10 w-fit lg:absolute lg:right-[11%] lg:-bottom-12 lg:mt-0"
            >
              <div className="-rotate-3 rounded-[10px] border border-black/5 bg-white px-6 py-4 shadow-[0_18px_42px_rgba(17,19,17,0.16)] transition-transform duration-500 hover:rotate-0 sm:px-8 sm:py-5">
                <p className="font-script text-center text-[1.9rem] leading-[1.15] font-bold text-[#111311] sm:text-[2.4rem]">
                  <span className="block">“Yang biasa pun</span>
                  <span className="relative mt-0.5 inline-block px-2 py-0.5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0.5 -z-10 h-[82%] -rotate-1 rounded-[3px] bg-[#D2FF00]"
                    />
                    layak diingat.”
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meja Polaroid Interaktif */}
      {activeItem && (
        <div
          data-lenis-prevent
          onClick={closeViewer}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={`Meja polaroid ${activeItem.caption}`}
          style={{
            backgroundColor: 'rgba(236, 234, 224, 0.94)',
            backgroundImage:
              'linear-gradient(to right, rgba(17,19,17,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,17,0.055) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between px-4 py-5 text-[#111311] backdrop-blur-md sm:px-8 sm:py-7"
        >
          {/* Bar Atas Minimal */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1200px] items-center justify-between"
          >
            <div className="flex items-center gap-2.5 text-[10px] font-bold tracking-[0.16em] uppercase sm:text-[11px]">
              <span className="rounded-[4px] bg-[#D2FF00] px-2 py-0.5 text-[#111311] tabular-nums">
                {String(selectedIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span className="text-[#111311]/70">LEMBAR KONTAK</span>
            </div>

            <button
              type="button"
              onClick={closeViewer}
              aria-label="Tutup galeri"
              className="inline-flex cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-[#111311]/25 bg-white/90 px-4 py-1.5 text-[10px] font-bold tracking-[0.14em] text-[#111311] uppercase shadow-sm transition hover:bg-[#111311] hover:text-[#F7F7F2] sm:text-[11px]"
            >
              <span>TUTUP</span>
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Panggung Tumpukan Polaroid */}
          <div className="relative mx-auto flex w-full max-w-[1160px] flex-1 items-center justify-center py-4">
            {/* Kartu Kiri Mengintip */}
            {prevItem && total > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  handlePrev()
                }}
                aria-label={`Lihat sebelumnya: ${prevItem.caption}`}
                className="group absolute left-[2%] z-10 hidden w-[230px] origin-bottom-right -rotate-[8deg] cursor-pointer bg-white p-2.5 pb-10 opacity-70 shadow-[0_18px_40px_rgba(17,19,17,0.16)] transition-all duration-300 hover:-translate-x-2 hover:-rotate-[5deg] hover:opacity-100 md:block lg:left-[10%] lg:w-[270px]"
              >
                <div
                  className="aspect-[4/4.4] w-full overflow-hidden"
                  style={{ background: prevItem.fallback }}
                >
                  {!imgError[prevItem.id] && (
                    <img
                      src={prevItem.src}
                      alt={prevItem.alt}
                      onError={() => markError(prevItem.id)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <span className="mt-3 block text-left text-[9px] font-semibold tracking-[0.14em] text-[#111311]/60 uppercase">
                  ← {prevItem.caption}
                </span>
              </button>
            )}

            {/* Kartu Aktif Tengah (Selotip Lime + Flip 3D) */}
            <div
              ref={activeCardRef}
              onClick={(e) => e.stopPropagation()}
              style={{ perspective: '1200px' }}
              className="relative z-30 w-[min(86vw,370px)] sm:w-[min(80vw,390px)]"
            >
              {/* Selotip Washi Lime */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3.5 left-1/2 z-40 h-7 w-24 -translate-x-1/2 -rotate-2 bg-[#D2FF00]/82 shadow-[0_2px_6px_rgba(17,19,17,0.12)] backdrop-blur-[1px]"
                style={{
                  clipPath: 'polygon(2% 8%, 98% 0%, 100% 92%, 96% 100%, 4% 96%, 0% 10%)',
                }}
              />

              {/* Inner 3D Container */}
              <div
                style={{
                  transformStyle: 'preserve-3d',
                  WebkitTransformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
                className="relative transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {/* Sisi Depan Polaroid */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className="rounded-[2px] bg-white p-3 pb-4 shadow-[0_28px_65px_rgba(17,19,17,0.24)] sm:p-4 sm:pb-5"
                >
                  <div
                    className="aspect-[4/4.3] max-h-[46dvh] w-full overflow-hidden bg-[#ECEAE0]"
                    style={{ background: activeItem.fallback }}
                  >
                    {!imgError[activeItem.id] && (
                      <img
                        src={activeItem.src}
                        alt={activeItem.alt}
                        onError={() => markError(activeItem.id)}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  {/* Bagian Bawah Putih Polaroid */}
                  <div className="mt-3.5 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-script text-[1.45rem] leading-[1.08] font-bold text-[#111311] sm:text-[1.7rem]">
                        {activeItem.handNote || activeItem.alt}
                      </p>
                      <p className="mt-1 text-[9.5px] font-semibold tracking-[0.14em] text-[#111311]/55 uppercase">
                        {activeItem.caption}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsFlipped(true)}
                      aria-label="Balik foto untuk membaca catatan"
                      className="inline-flex shrink-0 cursor-pointer touch-manipulation items-center gap-1 rounded-full border border-[#111311]/20 px-2.5 py-1 text-[9px] font-bold tracking-[0.12em] text-[#111311]/75 uppercase transition hover:border-[#111311] hover:bg-[#111311] hover:text-[#F7F7F2]"
                    >
                      <span>BALIK</span>
                      <span aria-hidden="true">↻</span>
                    </button>
                  </div>
                </div>

                {/* Sisi Belakang Polaroid */}
                <div
                  onClick={() => setIsFlipped(false)}
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    backgroundImage:
                      'repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(17,19,17,0.06) 28px)',
                  }}
                  className="absolute inset-0 flex cursor-pointer flex-col justify-between overflow-y-auto rounded-[2px] bg-[#FCFBF6] p-6 shadow-[0_28px_65px_rgba(17,19,17,0.24)] sm:p-8"
                >
                  <div className="flex items-start justify-between border-b border-dashed border-[#111311]/20 pb-3 text-[10px] font-bold tracking-[0.15em] text-[#111311]/60 uppercase">
                    <span>{activeItem.location || 'ARSIP PRIBADI'}</span>
                    <span className="tabular-nums">{activeItem.date || '2026'}</span>
                  </div>

                  <div className="my-auto py-4">
                    <span className="font-serif text-[1rem] italic text-[#111311]/55">
                      {activeItem.caption}
                    </span>
                    <p className="font-script mt-2 text-[1.65rem] leading-[1.28] font-bold text-[#111311] sm:text-[1.95rem]">
                      “{activeItem.story || activeItem.handNote || activeItem.alt}”
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 text-[9.5px] font-bold tracking-[0.14em] text-[#111311]/60 uppercase">
                    <span>ARCHIVAL PRINT // {activeItem.id}</span>
                    <span className="rounded-full bg-[#D2FF00] px-2.5 py-0.5 text-[#111311]">
                      BALIK KE FOTO ↺
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Kartu Kanan Mengintip */}
            {nextItem && total > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  handleNext()
                }}
                aria-label={`Lihat berikutnya: ${nextItem.caption}`}
                className="group absolute right-[2%] z-10 hidden w-[230px] origin-bottom-left rotate-[8deg] cursor-pointer bg-white p-2.5 pb-10 opacity-70 shadow-[0_18px_40px_rgba(17,19,17,0.16)] transition-all duration-300 hover:translate-x-2 hover:rotate-[5deg] hover:opacity-100 md:block lg:right-[10%] lg:w-[270px]"
              >
                <div
                  className="aspect-[4/4.4] w-full overflow-hidden"
                  style={{ background: nextItem.fallback }}
                >
                  {!imgError[nextItem.id] && (
                    <img
                      src={nextItem.src}
                      alt={nextItem.alt}
                      onError={() => markError(nextItem.id)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <span className="mt-3 block text-right text-[9px] font-semibold tracking-[0.14em] text-[#111311]/60 uppercase">
                  {nextItem.caption} →
                </span>
              </button>
            )}
          </div>

          {/* Kontrol Bawah */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[680px] items-center justify-between gap-3"
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto sebelumnya"
              className="inline-flex cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-[#111311]/25 bg-white px-4 py-2 text-[10px] font-bold tracking-[0.14em] text-[#111311] uppercase shadow-sm transition active:scale-95 hover:bg-[#111311] hover:text-[#F7F7F2]"
            >
              <span aria-hidden="true">←</span>
              <span className="hidden sm:inline">PREV</span>
            </button>

            <div className="flex items-center gap-1.5 rounded-full border border-[#111311]/15 bg-white/85 px-2.5 py-1.5 shadow-sm backdrop-blur-sm">
              {GALLERY_ITEMS.map((item, idx) => {
                const isActive = idx === selectedIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpTo(idx)}
                    aria-label={`Lompat ke ${item.caption}`}
                    style={{ background: item.fallback }}
                    className={`relative h-8 w-6 cursor-pointer touch-manipulation overflow-hidden rounded-[2px] transition-all duration-200 sm:h-9 sm:w-7 ${
                      isActive
                        ? '-translate-y-1 scale-110 ring-2 ring-[#111311] ring-offset-1 ring-offset-white'
                        : 'opacity-45 hover:opacity-100'
                    }`}
                  >
                    {!imgError[item.id] && (
                      <img
                        src={item.src}
                        alt=""
                        onError={() => markError(item.id)}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Foto berikutnya"
              className="inline-flex cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-[#111311]/25 bg-white px-4 py-2 text-[10px] font-bold tracking-[0.14em] text-[#111311] uppercase shadow-sm transition active:scale-95 hover:bg-[#111311] hover:text-[#F7F7F2]"
            >
              <span className="hidden sm:inline">NEXT</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}
    </>
  )
}