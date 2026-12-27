import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const FRAMES = [
  {
    id: 'sunrise',
    index: '001',
    location: 'JAWA TIMUR',
    bigWord: 'CAKRAWALA',
    subtitle: 'Sebelum matahari mengambil alih.',
    title: 'Pagi di Pinggir Laut',
    story:
      'Pagi perlahan membuka cakrawala. Di tengah laut, aku mengabadikan sejenak ketenangan sebelum matahari mengambil alih.',
    time: '05:42 WIB',
    src: '/images/journey-bg.avif',
    alt: 'Matahari terbit di tepi laut dengan siluet perahu',
    fallback:
      'linear-gradient(180deg, #F5B841 0%, #E87424 46%, #7C4426 78%, #221610 100%)',
    swatches: ['#F7BE38', '#E96A1E', '#9C4221', '#1E1510'],
  },
  {
    id: 'coast',
    index: '002',
    location: 'PESISIR SELATAN',
    bigWord: 'PASANG',
    subtitle: 'Ombak datang, lalu hilang lagi.',
    title: 'Buih di Ujung Karang',
    story:
      'Air laut terasa lebih dingin saat cahaya masih rendah. Satu bidikan singkat sebelum jejak kaki kembali terhapus ombak.',
    time: '06:18 WIB',
    src: '/images/ombak.avif',
    alt: 'Ombak biru menghantam bibir pantai dengan tebing karang',
    fallback:
      'linear-gradient(135deg, #2D7D94 0%, #64A4B5 52%, #DCE8EC 100%)',
    swatches: ['#DCE8EC', '#64A4B5', '#2D7D94', '#1F2C33'],
  },
]

const FILM_LOOKS = [
  { id: 'asli', label: 'ASLI', filter: 'none', grain: 0.06 },
  {
    id: 'hangat',
    label: 'HANGAT',
    filter: 'contrast(1.06) saturate(1.16) sepia(0.14)',
    grain: 0.11,
  },
  {
    id: 'mono',
    label: 'MONO',
    filter: 'grayscale(1) contrast(1.18) brightness(0.95)',
    grain: 0.18,
  },
]

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`

export default function JourneySpread() {
  const sectionRef = useRef(null)
  const wipeRef = useRef(null)
  const textBlockRef = useRef(null)
  const copyTimerRef = useRef(null)

  const [activeIndex, setActiveIndex] = useState(0)
  const [prevIndex, setPrevIndex] = useState(null)
  const [lookId, setLookId] = useState('asli')
  const [cleanView, setCleanView] = useState(false)
  const [copiedHex, setCopiedHex] = useState('')
  const [imgError, setImgError] = useState({})

  const activeFrame = FRAMES[activeIndex]
  const nextIndex = (activeIndex + 1) % FRAMES.length
  const nextFrame = FRAMES[nextIndex]
  const prevFrame = prevIndex !== null ? FRAMES[prevIndex] : null
  const activeLook = FILM_LOOKS.find((l) => l.id === lookId) || FILM_LOOKS[0]

  const markError = (key) => {
    setImgError((prev) => ({ ...prev, [key]: true }))
  }

  const handleSwapFrame = () => {
    if (nextIndex === activeIndex) return
    setPrevIndex(activeIndex)
    setActiveIndex(nextIndex)
    setCleanView(false)
  }

  const handleSelectFrame = (idx) => {
    if (idx === activeIndex) return
    setPrevIndex(activeIndex)
    setActiveIndex(idx)
    setCleanView(false)
  }

  const handleCopyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
      clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopiedHex(''), 1400)
    } catch {
      setCopiedHex('')
    }
  }

  useEffect(() => {
    return () => clearTimeout(copyTimerRef.current)
  }, [])

  // Efek wipe tirai saat berganti frame
  useEffect(() => {
    if (prevIndex === null) return

    if (wipeRef.current) {
      gsap.fromTo(
        wipeRef.current,
        { clipPath: 'inset(0% 0% 0% 100%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.78,
          ease: 'power3.inOut',
        }
      )
    }

    if (textBlockRef.current) {
      gsap.fromTo(
        textBlockRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.55, delay: 0.16, ease: 'power3.out' }
      )
    }
  }, [activeIndex, prevIndex])

  useGSAP(
    () => {
      // Animasi masuk meta bar
      gsap.from('.journey-fade', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      // Bukaan tirai halus saat frame muncul pertama kali
      gsap.fromTo(
        '.journey-frame',
        { clipPath: 'inset(4% 0% 0% 0%)', opacity: 0.2 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.journey-frame',
            start: 'top 82%',
            once: true,
          },
        }
      )

      // Parallax foto utama (sedikit zoom-out seiring scroll)
      gsap.fromTo(
        '.journey-media-parallax',
        { scale: 1.09, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.journey-frame',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )

      // Parallax teks besar + lapisan outline
      gsap.to('.journey-title-parallax', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-frame',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Parallax kartu kolase kanan bawah
      gsap.to('.journey-card-parallax', {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-frame',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Optical mouse parallax khusus desktop
      const mm = gsap.matchMedia()
      mm.add('(pointer: fine)', () => {
        const moveSolid = gsap.quickTo('.journey-title-mouse', 'x', {
          duration: 0.6,
          ease: 'power2.out',
        })
        const moveGhost = gsap.quickTo('.journey-ghost-mouse', 'x', {
          duration: 0.8,
          ease: 'power2.out',
        })

        const onMove = (e) => {
          const rect = sectionRef.current?.getBoundingClientRect()
          if (!rect) return
          const nx = (e.clientX - rect.left) / rect.width - 0.5
          moveSolid(nx * -16)
          moveGhost(nx * 24)
        }

        const el = sectionRef.current
        el?.addEventListener('mousemove', onMove)
        return () => el?.removeEventListener('mousemove', onMove)
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative w-full bg-[#F7F7F2] px-5 pt-16 pb-12 text-[#111311] sm:px-10 lg:px-14 lg:pt-20"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Top Meta Bar */}
        <div className="journey-fade mb-4 flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-[#111311]/70 uppercase sm:text-[11px]">
          <span>01 / JOURNEY</span>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full border border-[#111311]/60" />
              <span className="h-1.5 w-1.5 rounded-full border border-[#111311]/60" />
              <span className="h-1.5 w-1.5 rounded-full border border-[#111311]/60" />
            </span>
            <span className="opacity-45">/</span>
            <span>CATATAN LAPANGAN</span>
          </div>
        </div>

        {/* Main Spread Stage */}
        <div className="relative pb-2 md:pb-16">
          {/* Frame Foto Lanskap */}
          <div
            className="journey-frame relative h-[430px] w-full overflow-hidden rounded-[6px] sm:h-[530px] lg:h-[630px]"
            style={{ background: activeFrame.fallback }}
          >
            {/* Layer Media + Parallax */}
            <div className="journey-media-parallax absolute inset-0">
              {/* Foto lama di bawah saat transisi wipe berjalan */}
              {prevFrame && (
                <div
                  className="absolute inset-0"
                  style={{
                    background: prevFrame.fallback,
                    filter: activeLook.filter,
                  }}
                >
                  {!imgError[prevFrame.id] && (
                    <img
                      key={`prev-${prevFrame.id}`}
                      src={prevFrame.src}
                      alt=""
                      onError={() => markError(prevFrame.id)}
                      className="h-full w-full object-cover object-center transition-[filter] duration-500"
                    />
                  )}
                </div>
              )}

              {/* Foto aktif (dianimasikan wipe clip-path) */}
              <div
                ref={wipeRef}
                className="absolute inset-0 transition-[filter] duration-500"
                style={{
                  background: activeFrame.fallback,
                  filter: activeLook.filter,
                }}
              >
                {!imgError[activeFrame.id] && (
                  <img
                    key={`active-${activeFrame.id}`}
                    src={activeFrame.src}
                    alt={activeFrame.alt}
                    onError={() => markError(activeFrame.id)}
                    className="h-full w-full object-cover object-center"
                  />
                )}
              </div>
            </div>

            {/* Grain Analog Halus */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 mix-blend-overlay transition-opacity duration-500"
              style={{
                backgroundImage: GRAIN_SVG,
                backgroundSize: '180px 180px',
                opacity: activeLook.grain,
              }}
            />

            {/* Scrim Gelap Tipis (memudar saat Clean View aktif) */}
            <div
              className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/28 via-transparent to-black/52 transition-opacity duration-500 ${
                cleanView ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <div
              className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/38 via-black/10 to-transparent transition-opacity duration-500 ${
                cleanView ? 'opacity-0' : 'opacity-100'
              }`}
            />

            {/* Garis Siku Viewfinder Halus */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-4 z-20 transition-opacity duration-500 sm:inset-6 ${
                cleanView ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-white/55" />
              <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-white/55" />
              <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-white/55" />
              <span className="absolute right-0 bottom-0 h-4 w-4 border-r border-b border-white/55" />
            </div>

            {/* Tombol Toggle Mode Bersih (pojok kiri atas, jauh dari navbar tengah) */}
            <button
              type="button"
              onClick={() => setCleanView((prev) => !prev)}
              aria-pressed={cleanView}
              className="absolute top-6 left-6 z-30 inline-flex cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-white/40 bg-black/25 px-3 py-1.5 text-[9.5px] font-bold tracking-[0.14em] text-white/95 uppercase backdrop-blur-md transition hover:border-[#D2FF00] hover:bg-[#D2FF00] hover:text-[#111311] sm:top-9 sm:left-9 sm:text-[10px]"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  cleanView ? 'bg-[#D2FF00]' : 'bg-white/80'
                }`}
              />
              <span>{cleanView ? 'TAMPILKAN TEKS' : 'FOKUS FOTO'}</span>
            </button>

            {/* Tipografi Editorial Dua Lapis (kiri tengah — aman dari matahari & perahu) */}
            <div
              className={`pointer-events-none absolute inset-x-6 top-[23%] z-20 transition-all duration-500 sm:left-10 sm:right-auto sm:top-[25%] lg:left-14 lg:top-1/2 lg:-translate-y-[58%] ${
                cleanView
                  ? 'translate-y-4 opacity-0'
                  : 'translate-y-0 opacity-100'
              }`}
            >
              <div ref={textBlockRef} className="journey-title-parallax">
                <div className="mb-2.5 flex items-center gap-2.5 text-[9.5px] font-semibold tracking-[0.18em] text-[#F7F7F2]/90 uppercase drop-shadow sm:text-[11px]">
                  <span className="h-[2px] w-7 bg-[#D2FF00]" />
                  <span>
                    FRAME {activeFrame.index} / {activeFrame.location}
                  </span>
                </div>

                {/* Solid Word + Ghost Outline Echo */}
                <div className="relative select-none">
                  <span
                    aria-hidden="true"
                    className="journey-ghost-mouse font-display pointer-events-none absolute -top-2 left-1 block text-[clamp(3.1rem,9.2vw,8rem)] leading-[0.84] tracking-[-0.015em] text-transparent uppercase opacity-55 sm:-top-3 sm:left-2.5"
                    style={{
                      WebkitTextStroke: '1px rgba(247, 247, 242, 0.72)',
                    }}
                  >
                    {activeFrame.bigWord}
                  </span>

                  <h2 className="journey-title-mouse font-display relative text-[clamp(3.1rem,9.2vw,8rem)] leading-[0.84] tracking-[-0.015em] text-[#F7F7F2] uppercase drop-shadow-[0_12px_30px_rgba(0,0,0,0.3)]">
                    {activeFrame.bigWord}
                  </h2>
                </div>

                <p className="font-serif mt-3 text-[1.08rem] italic text-[#F7F7F2]/92 drop-shadow sm:mt-3.5 sm:text-[1.45rem]">
                  {activeFrame.subtitle}
                </p>
              </div>
            </div>

            {/* Meta Bawah Kiri: Swatch Klik-untuk-Salin + Timestamp */}
            <div
              className={`absolute bottom-6 left-6 z-20 flex flex-wrap items-center gap-2.5 transition-opacity duration-500 sm:bottom-8 sm:left-10 lg:left-14 ${
                cleanView ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
            >
              <div className="flex items-center gap-1.5">
                {activeFrame.swatches.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => handleCopyHex(hex)}
                    title={`Salin warna ${hex}`}
                    aria-label={`Salin warna ${hex}`}
                    style={{ backgroundColor: hex }}
                    className="h-3.5 w-3.5 cursor-pointer touch-manipulation rounded-[2px] border border-white/55 shadow-sm transition-transform hover:-translate-y-0.5 hover:scale-125 sm:h-4 sm:w-4"
                  />
                ))}
              </div>
              <span className="h-3 w-[1px] bg-white/45" />
              <p className="text-[9.5px] font-semibold tracking-[0.15em] text-white/95 uppercase tabular-nums drop-shadow sm:text-[10.5px]">
                {copiedHex
                  ? `DISALIN ${copiedHex}`
                  : `${activeFrame.time} / ${activeLook.label}`}
              </p>
            </div>
          </div>

          {/* Kartu Kolase Melayang (menggantung melewati garis bawah frame di desktop) */}
          <div
            className={`journey-card-parallax relative z-30 mx-4 -mt-11 transition-all duration-500 md:absolute md:right-8 md:bottom-0 md:mx-0 md:mt-0 md:w-[305px] lg:right-12 lg:w-[332px] ${
              cleanView
                ? 'pointer-events-none translate-y-6 opacity-0'
                : 'opacity-100'
            }`}
          >
            <article className="relative rounded-[10px] border border-[#111311]/10 bg-[#FCFCF8] p-4 shadow-[0_24px_60px_rgba(17,19,17,0.2)] sm:p-4.5">
              {/* Tab Selotip Lime Tipis di Atas Kartu */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-6 h-5 w-14 -rotate-2 bg-[#D2FF00]/90 shadow-sm"
                style={{
                  clipPath:
                    'polygon(3% 10%, 97% 0%, 100% 90%, 94% 100%, 4% 94%, 0% 14%)',
                }}
              />

              {/* Thumbnail Klik-untuk-Tukar Foto */}
              <button
                type="button"
                onClick={handleSwapFrame}
                aria-label={`Tukar tampilan ke ${nextFrame.title}`}
                className="group relative block aspect-[16/10] w-full cursor-pointer touch-manipulation overflow-hidden rounded-[6px] text-left"
                style={{ background: nextFrame.fallback }}
              >
                {!imgError[`thumb-${nextFrame.id}`] && (
                  <img
                    key={`thumb-${nextFrame.id}`}
                    src={nextFrame.src}
                    alt={nextFrame.alt}
                    onError={() => markError(`thumb-${nextFrame.id}`)}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}

                <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />

                <span className="absolute top-2.5 left-2.5 rounded-[3px] bg-black/55 px-1.5 py-0.5 text-[9px] font-bold tracking-[0.12em] text-[#D2FF00] tabular-nums backdrop-blur-sm">
                  {nextFrame.index}
                </span>

                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[9px] font-bold tracking-[0.12em] text-[#111311] uppercase shadow-sm transition group-hover:bg-[#D2FF00]">
                  <span>TUKAR</span>
                  <span aria-hidden="true">⇄</span>
                </span>
              </button>

              <div className="mt-3.5 flex items-center justify-between text-[9px] font-semibold tracking-[0.16em] text-[#111311]/55 uppercase sm:text-[10px]">
                <span>
                  CATATAN {activeFrame.index} / {activeFrame.location}
                </span>
                <span className="tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')}—
                  {String(FRAMES.length).padStart(2, '0')}
                </span>
              </div>

              <h3 className="font-serif mt-1.5 text-[1.45rem] leading-tight font-medium italic text-[#111311] sm:text-[1.65rem]">
                {activeFrame.title}
              </h3>

              <p className="mt-2 text-[12px] leading-[1.58] text-[#111311]/75 sm:text-[12.5px]">
                {activeFrame.story}
              </p>

              {/* Footer Kartu: Progress Garis */}
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#111311]/10 pt-3">
                <div className="flex flex-1 items-center gap-1.5">
                  {FRAMES.map((frame, idx) => (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => handleSelectFrame(idx)}
                      aria-label={`Pilih ${frame.title}`}
                      className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? 'w-7 bg-[#111311]'
                          : 'w-2.5 bg-[#111311]/20 hover:bg-[#111311]/45'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[9px] font-bold tracking-[0.14em] text-[#111311]/55 uppercase">
                  KLIK FOTO
                </span>
              </div>
            </article>
          </div>
        </div>

        {/* Bottom Editorial Strip + Film Grading Switcher */}
        <div className="journey-fade mt-5 flex flex-wrap items-center justify-between gap-4 text-[10px] font-semibold tracking-[0.16em] text-[#111311]/70 uppercase sm:text-[11px]">
          <div className="flex flex-wrap items-center gap-4">
            <span>EDISI 01 / JURNAL VISUAL</span>

            <div className="flex items-center gap-1 rounded-full border border-[#111311]/15 bg-white/75 p-0.5">
              {FILM_LOOKS.map((look) => {
                const isActive = look.id === lookId
                return (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => setLookId(look.id)}
                    aria-pressed={isActive}
                    className={`cursor-pointer touch-manipulation rounded-full px-2.5 py-1 text-[9.5px] font-bold tracking-[0.12em] uppercase transition ${
                      isActive
                        ? 'bg-[#111311] text-[#D2FF00]'
                        : 'text-[#111311]/60 hover:text-[#111311]'
                    }`}
                  >
                    {look.label}
                  </button>
                )
              })}
            </div>
          </div>

          <span>JAWA, INDONESIA</span>
        </div>
      </div>

      {/* Garis Pemisah Halus ke Section Galeri */}
      <div className="mx-auto mt-12 max-w-[1360px] border-t border-[#111311]/12 lg:mt-16" />
    </section>
  )
}