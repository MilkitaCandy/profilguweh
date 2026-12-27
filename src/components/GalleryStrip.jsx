import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const GALLERY_ITEMS = [
  {
    id: '01',
    caption: '01 / AFTER SNBT',
    src: '/images/strip-01.avif',
    alt: 'Setelah kalah perang',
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
    alt: 'Tidur di tengah hutan',
    fallback: 'linear-gradient(180deg, #C7D3CC 0%, #6D8873 50%, #2C3D2D 100%)',
    desktopPos: 'lg:mt-2 lg:mr-4 lg:z-20',
    tilt: 'rotate-[5deg] lg:rotate-[6deg]',
    parallaxY: 24,
  },
  {
    id: '05',
    caption: '05 / LOP LOP MIE AYAM',
    src: '/images/strip-05.avif',
    alt: 'Mie ayam di tengah kota',
    fallback: 'linear-gradient(180deg, #4B7EA3 0%, #7E8C75 55%, #3C3227 100%)',
    desktopPos: 'lg:mt-6 lg:z-10',
    tilt: 'rotate-[-4deg] lg:rotate-[5deg]',
    parallaxY: -20,
  },
]

export default function GalleryStrip() {
  const sectionRef = useRef(null)
  const [imgError, setImgError] = useState({})

  const markError = (id) => {
    setImgError((prev) => ({ ...prev, [id]: true }))
  }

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
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                data-parallax={item.parallaxY}
                className={`gallery-parallax gallery-card-enter relative ${item.desktopPos} lg:w-[21.5%] lg:max-w-[275px]`}
              >
                <figure
                  className={`group cursor-pointer bg-white p-2.5 pb-6 shadow-[0_14px_34px_rgba(17,19,17,0.12)] transition-all duration-500 ease-out sm:p-3 sm:pb-7 ${item.tilt} hover:z-40 hover:-translate-y-3 hover:scale-[1.06] hover:rotate-0 hover:shadow-[0_24px_50px_rgba(17,19,17,0.2)]`}
                >
                  <div
                    className="aspect-[3/4] w-full overflow-hidden"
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

                  <figcaption className="mt-3 text-[9px] font-semibold tracking-[0.12em] text-[#111311]/75 uppercase sm:text-[10px]">
                    {item.caption}
                  </figcaption>
                </figure>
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
  )
}