import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function JourneySpread() {
  const sectionRef = useRef(null)
  const [imgError, setImgError] = useState({})

  const markError = (key) => {
    setImgError((prev) => ({ ...prev, [key]: true }))
  }

  useGSAP(
    () => {
      // Animasi masuk elemen teks & kartu
      gsap.from('.journey-fade', {
        y: 26,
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

      // Reveal frame foto utama
      gsap.from('.journey-frame', {
        scale: 0.97,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journey-frame',
          start: 'top 82%',
          once: true,
        },
      })

      // Parallax teks besar di belakang subjek
      gsap.to('.journey-title-parallax', {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-frame',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Parallax potret cutout
      gsap.to('.journey-cutout-parallax', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-frame',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Parallax kartu glassmorphism
      gsap.to('.journey-card-parallax', {
        y: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-frame',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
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

        {/* Main Spread Container */}
        <div className="relative">
          {/* Frame Foto Lanskap */}
          <div
            className="journey-frame relative h-[400px] w-full overflow-hidden rounded-[6px] sm:h-[520px] lg:h-[640px]"
            style={{
              background:
                'linear-gradient(180deg, #E8E3D5 0%, #C6CEBE 28%, #8BA28B 56%, #455D47 82%, #243325 100%)',
            }}
          >
            {/* Background Lanskap */}
            {!imgError['bg'] && (
              <img
                src="/images/journey-bg.avif"
                alt="Pagi berkabut di dataran tinggi"
                onError={() => markError('bg')}
                className="h-full w-full object-cover object-center"
              />
            )}

            {/* Gradasi halus agar teks tetap kontras */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F7F7F2]/35 via-transparent to-black/30" />


            {/* Micro Caption Kiri Bawah */}
            <p className="pointer-events-none absolute bottom-4 left-4 z-30 text-[10px] font-semibold tracking-[0.14em] text-white/95 uppercase drop-shadow sm:bottom-6 sm:left-7 sm:text-[11px]">
              07:12 WIB / DI BALIK LENSA
            </p>
          </div>

          {/* Kartu Glassmorphism (tumpuk di kanan pada desktop, rapi di bawah pada mobile) */}
          <div className="journey-card-parallax relative z-30 mx-4 -mt-10 md:absolute md:right-7 md:bottom-8 md:mx-0 md:mt-0 md:w-[300px] lg:right-12 lg:bottom-12 lg:w-[345px]">
            <article className="rounded-[12px] border border-white/75 bg-white/72 p-4 shadow-[0_20px_48px_rgba(17,19,17,0.16)] backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 sm:p-5">
              {/* Thumbnail Foto di dalam Kartu */}
              <div
                className="aspect-[16/10] w-full overflow-hidden rounded-[6px]"
                style={{
                  background:
                    'linear-gradient(135deg, #8EA395 0%, #4D6A56 50%, #263A2C 100%)',
                }}
              >
                {!imgError['card'] && (
                  <img
                    src="/images/strip-right.avif"
                    alt="Jalur hutan berkabut"
                    onError={() => markError('card')}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                )}
              </div>

              <p className="mt-4 text-[9px] font-semibold tracking-[0.16em] text-[#111311]/60 uppercase sm:text-[10px]">
                CATATAN 001 / JAWA TIMUR
              </p>

              <h3 className="font-serif mt-1.5 text-[1.45rem] leading-tight font-medium italic text-[#111311] sm:text-[1.75rem]">
                Pagi di Pinggir Laut
              </h3>

              <p className="mt-2.5 text-[12px] leading-[1.55] text-[#111311]/75 sm:text-[12.5px]">
                Pagi perlahan membuka cakrawala. Di tengah laut,
                aku mengabadikan sejenak ketenangan sebelum matahari mengambil alih.
              </p>
            </article>
          </div>
        </div>

        {/* Bottom Meta Bar */}
        <div className="journey-fade mt-5 flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-[#111311]/70 uppercase sm:text-[11px]">
          <span>EDISI 01 / JURNAL VISUAL</span>
          <span>JAWA, INDONESIA</span>
        </div>
      </div>

      {/* Garis Pemisah Halus ke Section Galeri */}
      <div className="mx-auto mt-12 max-w-[1360px] border-t border-[#111311]/12 lg:mt-16" />
    </section>
  )
}