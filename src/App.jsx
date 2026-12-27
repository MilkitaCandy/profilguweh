import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './components/Hero'
import JourneySpread from './components/JourneySpread'
import GalleryStrip from './components/GalleryStrip'
import FavoriteFilms from './components/FavoriteFilms'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <main className="w-full bg-[#F7F7F2]">
      <Hero />
      <JourneySpread />
      <GalleryStrip />
      <FavoriteFilms />

      {/* Placeholder section berikutnya (Archive Picks & Footer) */}
      <section
        id="about"
        className="flex min-h-[50vh] flex-col items-center justify-center bg-[#F7F7F2] px-6 py-24 text-center text-[#111311]"
      >
        <p className="text-xs font-semibold tracking-[0.2em] text-[#111311]/55 uppercase">
          SECTION BERIKUTNYA
        </p>
        <h2 className="font-display mt-3 text-5xl uppercase sm:text-7xl">
          ARCHIVE PICKS &amp; FOOTER
        </h2>
      </section>
    </main>
  )
}