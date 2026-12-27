import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const PALETTE = [
  { name: 'Krem Terang', hex: '#F7F7F2' },
  { name: 'Putih', hex: '#FFFFFF' },
  { name: 'Biru Langit', hex: '#2F80ED' },
  { name: 'Teal', hex: '#2A9D8F' },
  { name: 'Kuning Senja', hex: '#F4C430' },
  { name: 'Lime', hex: '#D2FF00' },
  { name: 'Hitam Arang', hex: '#111311', bordered: true },
]

// Ganti URL dengan akun aslimu
const SOCIAL_LINKS = [
  { label: 'INSTAGRAM', href: 'https://www.instagram.com/fsabmyu?hvrq=NnJsNTFmMTgwaTNz' },
  { label: 'LETTERBOXD', href: 'https://boxd.it/lDLyx' },
  { label: 'TIKTOK', href: 'https://www.tiktok.com/@abimm0_0?_r=1&_t=ZS-9CZjLLnLrmO' },
]

export default function Footer({ onScrollTop }) {
  const footerRef = useRef(null)
  const [copiedHex, setCopiedHex] = useState('')

  const handleCopy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
      setTimeout(() => setCopiedHex(''), 1500)
    } catch {
      setCopiedHex('')
    }
  }

  const handleScrollTop = () => {
    if (onScrollTop) {
      onScrollTop()
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  useGSAP(
    () => {
      gsap.from('.footer-fade', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 92%',
          once: true,
        },
      })
    },
    { scope: footerRef }
  )

  return (
    <footer
      id="about"
      ref={footerRef}
      className="relative w-full bg-[#111311] px-5 pt-14 pb-8 text-[#F7F7F2] sm:px-10 sm:pt-16 sm:pb-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Top Meta Bar */}
        <div className="footer-fade mb-12 flex items-center justify-between border-b border-white/15 pb-4 text-[10px] font-semibold tracking-[0.16em] text-[#F7F7F2]/75 uppercase sm:mb-14 sm:text-[11px]">
          <span>05 / ABOUT</span>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full border border-white/60" />
              <span className="h-1.5 w-1.5 rounded-full border border-white/60" />
              <span className="h-1.5 w-1.5 rounded-full border border-white/60" />
            </span>
            <span className="opacity-45">/</span>
            <span>SAMPAI JUMPA</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end lg:gap-10">
          {/* Kolom Kiri: Headline & Palet */}
          <div>
            <h2 className="footer-fade">
              <span className="font-display block text-[clamp(3.2rem,8.4vw,6.8rem)] leading-[0.9] tracking-[-0.015em] text-[#F7F7F2] uppercase">
                MARI BERTUKAR
              </span>
              <span className="font-serif mt-1 block text-[clamp(3.1rem,8.2vw,6.5rem)] leading-[1.02] font-normal italic text-[#F7F7F2]">
                cerita.
              </span>
            </h2>

            {/* Strip Swatch Palet 01 (klik untuk salin hex) */}
            <div className="footer-fade mt-8 flex flex-wrap items-center gap-2 sm:mt-10">
              {PALETTE.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopy(swatch.hex)}
                  title={`${swatch.name} (${swatch.hex}) — klik untuk salin`}
                  aria-label={`Salin warna ${swatch.name} ${swatch.hex}`}
                  style={{ backgroundColor: swatch.hex }}
                  className={`h-4 w-4 cursor-pointer rounded-[3px] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110 sm:h-4.5 sm:w-4.5 ${
                    swatch.bordered ? 'border border-white/35' : ''
                  }`}
                />
              ))}
              <span className="ml-1.5 text-[9.5px] font-semibold tracking-[0.14em] text-[#F7F7F2]/60 uppercase tabular-nums sm:text-[10px]">
                {copiedHex ? `DISALIN ${copiedHex}` : 'PALET 01'}
              </span>
            </div>
          </div>

          {/* Kolom Kanan: Ajakan & Tautan */}
          <div className="footer-fade flex flex-col gap-6 lg:w-full lg:max-w-[440px] lg:gap-8">
            <div className="text-left">
              <p className="text-[13px] leading-[1.55] text-[#F7F7F2]/75 sm:text-[14px]">
                Punya cerita, rekomendasi film, atau ide? Aku senang mendengarnya.
              </p>
              <p className="mt-3 text-[12.5px] font-semibold text-[#F7F7F2] sm:text-[13px]">
                Hubungi Saya :
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] font-bold tracking-[0.14em] text-[#F7F7F2] uppercase sm:text-[10.5px] lg:flex-nowrap lg:justify-between lg:gap-x-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-[#D2FF00]"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}

              <button
                type="button"
                onClick={handleScrollTop}
                className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap uppercase transition-colors hover:text-[#D2FF00]"
              >
                <span>KE ATAS</span>
                <span aria-hidden="true">↑</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Divider & Copyright Bar */}
        <div className="footer-fade mt-12 flex flex-col gap-2 border-t border-white/15 pt-5 text-[10px] font-semibold tracking-[0.1em] text-[#F7F7F2]/60 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:text-[10.5px]">
          <span>© 2026 / Fais Abimanyu</span>
          <span className="tracking-[0.16em] uppercase">
            PERSONAL ARCHIVE / VOL. 01
          </span>
        </div>
      </div>
    </footer>
  )
}