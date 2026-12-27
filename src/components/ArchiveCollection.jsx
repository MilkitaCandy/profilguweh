import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const PLAYLIST = [
  {
    id: 'track-01',
    title: 'A Sorrowful Reunion',
    artist: 'Reality Club',
    audioSrc: '/audio/track-02.mp3',
    coverSrc: '/images/playlist2.jpeg',
    fallbackCover:
      'radial-gradient(circle at 72% 28%, #D92626 0%, #520A0E 38%, #0A0607 78%)',
  },
  {
    id: 'track-02',
    title: 'Love Epiphany',
    artist: 'Reality Club',
    audioSrc: '/audio/track-01.mp3',
    coverSrc: '/images/playlist1.jpeg',
    fallbackCover:
      'radial-gradient(circle at 30% 35%, #2D6A7B 0%, #162E36 48%, #0B0D0E 85%)',
  },
]

const OBJECT_ITEMS = [
  {
    id: 'obj-01',
    caption: '01 / CETAK FOTO',
    src: '/images/obj-01.jpg',
    alt: 'Cetak foto polaroid pantai',
    fallback:
      'linear-gradient(145deg, #E6E3DC 0%, #C8D6E2 42%, #D49A6A 72%, #3D5B73 100%)',
  },
  {
    id: 'obj-02',
    caption: '02 / JURNAL KAIN',
    src: '/images/obj-02.jpg',
    alt: 'Buku catatan kain hijau toska',
    fallback:
      'linear-gradient(145deg, #217375 0%, #114C4E 55%, #092B2C 100%)',
  },
]

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export default function ArchiveCollection() {
  const sectionRef = useRef(null)
  const audioRef = useRef(null)
  const shouldPlayOnChangeRef = useRef(false)

  const [imgError, setImgError] = useState({})
  const [trackIndex, setTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [isMuted, setIsMuted] = useState(false)
  const [audioError, setAudioError] = useState('')
  const [liked, setLiked] = useState(false)

  const currentTrack = PLAYLIST[trackIndex]
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0
  const remainingTime = duration > 0 ? Math.max(duration - currentTime, 0) : 0
  const effectiveVolume = isMuted ? 0 : volume

  const markError = (key) => {
    setImgError((prev) => ({ ...prev, [key]: true }))
  }

  // Sinkronkan volume ke elemen <audio>
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = effectiveVolume
    }
  }, [effectiveVolume])

  // Putar otomatis ketika pindah lagu jika sebelumnya sedang playing
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    setCurrentTime(0)
    setDuration(0)
    setAudioError('')

    if (shouldPlayOnChangeRef.current) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false)
          setAudioError(`File ${currentTrack.audioSrc} belum ada atau gagal diputar.`)
        })
    }
  }, [trackIndex, currentTrack.audioSrc])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      shouldPlayOnChangeRef.current = false
      return
    }

    setAudioError('')
    try {
      await audio.play()
      setIsPlaying(true)
      shouldPlayOnChangeRef.current = true
    } catch {
      setIsPlaying(false)
      setAudioError(`Taruh file MP3 di public${currentTrack.audioSrc}`)
    }
  }

  const handlePrev = () => {
    shouldPlayOnChangeRef.current = isPlaying
    setTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length)
  }

  const handleNext = () => {
    shouldPlayOnChangeRef.current = isPlaying
    setTrackIndex((prev) => (prev + 1) % PLAYLIST.length)
  }

  const handleSeek = (e) => {
    const value = Number(e.target.value)
    setCurrentTime(value)
    if (audioRef.current) {
      audioRef.current.currentTime = value
    }
  }

  const handleVolumeChange = (e) => {
    const val = Number(e.target.value)
    setVolume(val)
    if (val > 0 && isMuted) setIsMuted(false)
  }

  useGSAP(
    () => {
      gsap.from('.col-fade', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })

      gsap.from('.col-collage-enter', {
        scale: 0.95,
        y: 34,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.col-collage-wrap',
          start: 'top 80%',
          once: true,
        },
      })

      // Parallax halus antara foto, player miring, dan badge 2112
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        gsap.to('.col-player-parallax', {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: '.col-collage-wrap',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
        gsap.to('.col-badge-parallax', {
          y: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.col-collage-wrap',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-[#5B090C] px-5 pt-14 pb-20 text-white sm:px-10 sm:pt-18 sm:pb-28 lg:px-14"
    >
      {/* Elemen audio HTML5 tersembunyi */}
      <audio
        ref={audioRef}
        src={currentTrack.audioSrc}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onEnded={handleNext}
        onError={() => {
          if (isPlaying) {
            setIsPlaying(false)
            setAudioError(`Taruh file MP3 di public${currentTrack.audioSrc}`)
          }
        }}
      />

      <div className="mx-auto max-w-[1360px]">
        {/* Top Meta Bar */}
        <div className="col-fade mb-10 flex items-center justify-between border-b border-white/25 pb-4 text-[10px] font-semibold tracking-[0.16em] text-white/85 uppercase sm:mb-14 sm:text-[11px]">
          <span>04 / COLLECTION</span>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full border border-white/75" />
              <span className="h-1.5 w-1.5 rounded-full border border-white/75" />
              <span className="h-1.5 w-1.5 rounded-full border border-white/75" />
            </span>
            <span className="opacity-50">/</span>
            <span>EDISI 07</span>
          </div>
        </div>

        {/* Split Asimetris 12 Kolom */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri (5 Kolom) */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              {/* Eyebrow */}
              <div className="col-fade flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-white/80 uppercase sm:text-[11px]">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#F05252]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F05252]/70" />
                </span>
                <span>ARCHIVE PICKS</span>
              </div>

              {/* Headline 3 Baris Campuran Anton + Playfair Italic */}
              <h2 className="col-fade mt-5 text-[clamp(3.3rem,6.5vw,5.4rem)] leading-[0.94] tracking-[-0.015em]">
                <span className="font-display block text-white">Who Knows</span>
                <span className="font-serif block font-normal italic text-white/75">
                  Where Life
                </span>
                <span className="font-display block text-white">
                  Will Take <span className="text-[#F05252] uppercase">YOU</span>
                </span>
              </h2>

              {/* Kutipan Singkat */}
              <p className="col-fade mt-6 max-w-[330px] text-[13px] leading-[1.6] text-white/80 sm:text-[14px]">
                “Life becomes lighter when you understand that there are no wrong
                decisions, because every choice simply takes you exactly where
                you’re meant to go.”
              </p>

              {/* CTA Pill */}
              <div className="col-fade mt-7">
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F05252] px-5 py-2.5 text-[10px] font-bold tracking-[0.14em] text-[#1C0405] uppercase transition duration-300 hover:-translate-y-0.5 hover:bg-[#FF6B6B] sm:text-[11px]"
                >
                  <span>LIHAT KOLEKSI</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            {/* 2 Thumbnail Objek Pilihan */}
            <div className="col-fade mt-12 sm:mt-14">
              <div className="mb-3 flex items-center justify-between text-[9.5px] font-semibold tracking-[0.14em] text-white/75 uppercase sm:text-[10px]">
                <span>OBJEK PILIHAN</span>
                <span>01—02 / ARSIP</span>
              </div>

              <div className="grid max-w-[440px] grid-cols-2 gap-6 sm:gap-12">
                {OBJECT_ITEMS.map((item) => (
                  <figure key={item.id} className="group cursor-pointer">
                    <div
                      className="aspect-square w-full overflow-hidden rounded-[6px] bg-white p-2 shadow-[0_14px_30px_rgba(0,0,0,0.28)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
                    >
                      <div
                        className="h-full w-full overflow-hidden rounded-[3px]"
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
                      </div>
                    </div>
                    <figcaption className="mt-2.5 text-[9.5px] font-semibold tracking-[0.12em] text-white/80 uppercase sm:text-[10px]">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom Kanan (7 Kolom) — Kolase Foto + Music Player Miring + Badge 2112 */}
          <div className="col-collage-wrap relative lg:col-span-7 lg:pl-6">
            <div className="col-collage-enter relative mx-auto max-w-[580px] pt-6 pb-10 sm:pt-4 lg:mx-0 lg:mr-20 lg:max-w-none">
              {/* Foto Utama Tebing Pantai */}
              <div
                className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[8px] shadow-[0_24px_60px_rgba(0,0,0,0.4)] sm:aspect-[4/3.9]"
                style={{
                  background:
                    'linear-gradient(180deg, #98BEE0 0%, #5B99CE 30%, #66B1BE 55%, #376F6A 78%, #2E2B22 100%)',
                }}
              >
                {!imgError['beach'] && (
                  <img
                    src="/images/pantai.jpeg"
                    alt="Duduk di tebing menghadap pantai"
                    onError={() => markError('beach')}
                    className="h-full w-full object-cover object-center"
                  />
                )}
              </div>

              {/* Kartu Music Player Miring (Interaktif Beneran) */}
              <div className="col-player-parallax relative z-20 mx-auto -mt-12 w-[250px] sm:absolute sm:-top-5 sm:-right-8 sm:mx-0 sm:mt-0 sm:w-[248px] lg:-right-24 lg:w-[265px]">
                <div className="rotate-[5deg] rounded-[28px] border border-white/15 bg-[#09090B]/95 p-3.5 text-white shadow-[0_28px_65px_rgba(0,0,0,0.6)] backdrop-blur-md transition-transform duration-500 ease-out hover:rotate-[1deg] sm:rotate-[8deg]">
                  {/* Garis Notch Atas ala Ponsel */}
                  <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/80" />

                  {/* Cover Lagu */}
                  <div
                    className="relative aspect-square w-full overflow-hidden rounded-[14px]"
                    style={{ background: currentTrack.fallbackCover }}
                  >
                    {!imgError[currentTrack.id] && (
                      <img
                        src={currentTrack.coverSrc}
                        alt={`Cover ${currentTrack.title}`}
                        onError={() => markError(currentTrack.id)}
                        className={`h-full w-full object-cover transition-transform duration-700 ${
                          isPlaying ? 'scale-105' : 'scale-100'
                        }`}
                      />
                    )}
                    {/* Indikator kecil sedang diputar */}
                    {isPlaying && (
                      <div className="absolute bottom-2.5 left-2.5 flex items-end gap-[3px] rounded-full bg-black/55 px-2 py-1 backdrop-blur-sm">
                        <span className="h-2.5 w-[2.5px] animate-pulse rounded-full bg-[#F05252]" />
                        <span className="h-3.5 w-[2.5px] animate-pulse rounded-full bg-[#F05252] [animation-delay:150ms]" />
                        <span className="h-2 w-[2.5px] animate-pulse rounded-full bg-[#F05252] [animation-delay:300ms]" />
                      </div>
                    )}
                  </div>

                  {/* Baris Info Kecil + Like */}
                  <div className="mt-3 flex items-center justify-between gap-2 px-0.5">
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-white/95">
                        {currentTrack.title}
                      </p>
                      <p className="truncate text-[9px] text-white/50">
                        {currentTrack.artist}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLiked((prev) => !prev)}
                      aria-label="Sukai lagu"
                      className={`flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${
                        liked
                          ? 'border-[#F05252] bg-[#F05252] text-white'
                          : 'border-white/25 text-white/75 hover:border-white hover:text-white'
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3"
                        fill={liked ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        strokeWidth="2.2"
                      >
                        <path
                          d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Progress / Seek Bar */}
                  <div className="mt-3 px-0.5">
                    <div className="relative flex h-3 items-center">
                      <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                        <div
                          className="h-full rounded-full bg-white"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={duration || 100}
                        step={0.1}
                        value={currentTime}
                        onChange={handleSeek}
                        aria-label="Atur durasi lagu"
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      />
                    </div>
                    <div className="mt-0.5 flex justify-between text-[8.5px] font-medium text-white/60 tabular-nums">
                      <span>{formatTime(currentTime)}</span>
                      <span>{duration > 0 ? `-${formatTime(remainingTime)}` : '0:00'}</span>
                    </div>
                  </div>

                  {/* Kontrol Prev / Play-Pause / Next */}
                  <div className="mt-2.5 flex items-center justify-center gap-6">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Lagu sebelumnya"
                      className="cursor-pointer p-1 text-white/85 transition hover:scale-110 hover:text-white"
                    >
                      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor">
                        <path d="M11 6L4 12l7 6V6zm9 0l-7 6 7 6V6z" />
                      </svg>
                    </button>

                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#09090B] transition hover:scale-105 hover:bg-[#F05252] hover:text-white"
                    >
                      {isPlaying ? (
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                          <path d="M7 5h3.5v14H7V5zm6.5 0H17v14h-3.5V5z" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" className="h-5 w-5 translate-x-[1px]" fill="currentColor">
                          <path d="M8 5.5v13l10-6.5L8 5.5z" />
                        </svg>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Lagu berikutnya"
                      className="cursor-pointer p-1 text-white/85 transition hover:scale-110 hover:text-white"
                    >
                      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor">
                        <path d="M4 6l7 6-7 6V6zm9 0l7 6-7 6V6z" />
                      </svg>
                    </button>
                  </div>

                  {/* Volume Slider */}
                  <div className="mt-3.5 flex items-center gap-2 px-1 pb-1">
                    <button
                      type="button"
                      onClick={() => setIsMuted((prev) => !prev)}
                      aria-label={isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
                      className="cursor-pointer text-white/65 transition hover:text-white"
                    >
                      {effectiveVolume === 0 ? (
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                          <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                          <path d="M7 9v6h4l5 5V4l-5 5H7z" />
                        </svg>
                      )}
                    </button>

                    <div className="relative flex h-3 flex-1 items-center">
                      <div className="h-[3px] w-full rounded-full bg-white/25">
                        <div
                          className="relative h-full rounded-full bg-white"
                          style={{ width: `${effectiveVolume * 100}%` }}
                        >
                          <span className="absolute top-1/2 right-0 h-2.5 w-2.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow" />
                        </div>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.01}
                        value={effectiveVolume}
                        onChange={handleVolumeChange}
                        aria-label="Atur volume"
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      />
                    </div>

                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-white/65" fill="currentColor">
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    </svg>
                  </div>

                  {/* Pesan kecil jika file MP3 belum ditaruh */}
                  {audioError && (
                    <p className="mt-1.5 text-center text-[9px] leading-snug text-[#FF9B9B]">
                      {audioError}
                    </p>
                  )}
                </div>
              </div>

              {/* Badge Merah "2112" Miring */}
              <div className="col-badge-parallax pointer-events-none relative z-20 -mt-6 ml-2 w-fit sm:absolute sm:bottom-3 sm:left-6 sm:mt-0 sm:ml-0">
                <div className="-rotate-6 rounded-[12px] border-[3px] border-white bg-[#A50F14] px-7 py-2 shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:px-9 sm:py-2.5">
                  <span className="font-display block text-[2rem] leading-none tracking-[0.06em] text-white sm:text-[2.5rem]">
                    2112
                  </span>
                </div>
              </div>
            </div>

            {/* Micro Caption Kanan Bawah */}
            <p className="mt-2 text-right text-[9.5px] font-semibold tracking-[0.16em] text-white/75 uppercase sm:mt-4 sm:text-[10px]">
              FIG. 07 / Klub Kenyataan
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}