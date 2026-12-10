import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '../ui/Button'

const ABOUT_HIGHLIGHTS = [
  {
    heading: 'Let the clouds choose the pace',
    caption: 'HIGH-ALTITUDE DAYS',
    text: 'Build in room for weather, wonder, and the unexpected views that make a Himalayan journey feel personal.',
    button: 'Build an itinerary',
    to: '/travel',
    image: '/assets/hotel/facade/IMG_6854.jpg',
    srcSet:
      '/assets/hotel/facade/IMG_6854-480w.webp 480w, /assets/hotel/facade/IMG_6854-768w.webp 768w, /assets/hotel/facade/IMG_6854-1024w.webp 1024w, /assets/hotel/facade/IMG_6854-1440w.webp 1440w',
  },
  {
    heading: 'In the Heart of M.G. Marg',
    caption: 'PRIME GANGTOK ADDRESS',
    text: 'Step out onto Gangtok’s iconic pedestrian boulevard — surrounded by cafes, boutiques, and crisp Himalayan air.',
    button: 'Our Story & Location',
    to: '/about',
    image: '/assets/hotel/facade/IMG_6873.jpg',
    srcSet:
      '/assets/hotel/facade/IMG_6873-480w.webp 480w, /assets/hotel/facade/IMG_6873-768w.webp 768w, /assets/hotel/facade/IMG_6873-1024w.webp 1024w',
  },
  {
    heading: 'Serene Himalayan Suites',
    caption: 'THOUGHTFUL COMFORT',
    text: 'Spacious King Large, King, Queen, and Standard rooms crafted with warm textures, plush bedding, and modern amenities.',
    button: 'Explore Our Rooms',
    to: '/rooms',
    image: '/assets/hotel/king-large/IMG_4827.jpg',
    srcSet:
      '/assets/hotel/king-large/IMG_4827-480w.webp 480w, /assets/hotel/king-large/IMG_4827-768w.webp 768w, /assets/hotel/king-large/IMG_4827-1024w.webp 1024w, /assets/hotel/king-large/IMG_4827-1440w.webp 1440w',
  },
  {
    heading: 'Warm Sikkimese Hospitality',
    caption: '24/7 CONCIERGE CARE',
    text: 'Attentive room service, high-speed Wi-Fi, and personal travel assistance tailored to every guest.',
    button: 'Contact Concierge',
    to: '/contact',
    image: '/assets/hotel/king/IMG_6992.jpg',
    srcSet:
      '/assets/hotel/king/IMG_6992-480w.webp 480w, /assets/hotel/king/IMG_6992-768w.webp 768w, /assets/hotel/king/IMG_6992-1024w.webp 1024w',
  },
]

export default function AboutHighlightsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const activeItem = ABOUT_HIGHLIGHTS[activeIndex]
  const aboutTrackRef = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    if (!mq.matches) return

    const handleScroll = () => {
      const el = aboutTrackRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = el.offsetHeight - window.innerHeight
      if (scrollable <= 0) return
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable))
      const nextIndex = Math.min(
        ABOUT_HIGHLIGHTS.length - 1,
        Math.floor(progress * ABOUT_HIGHLIGHTS.length)
      )
      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      if (window.innerWidth >= 1024) return
      setActiveIndex((prev) => (prev + 1) % ABOUT_HIGHLIGHTS.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [isPaused])

  const prevHighlight = () => {
    setActiveIndex((prev) => (prev - 1 + ABOUT_HIGHLIGHTS.length) % ABOUT_HIGHLIGHTS.length)
  }

  const nextHighlight = () => {
    setActiveIndex((prev) => (prev + 1) % ABOUT_HIGHLIGHTS.length)
  }

  return (
    <section
      className="container-lux border-t border-ivory/10 py-10 sm:py-14"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div ref={aboutTrackRef} className="relative h-auto lg:h-[260vh]">
        <div className="lg:sticky lg:top-28 grid min-w-0 grid-cols-12 gap-6 md:gap-10 lg:gap-12 items-center">
          <div className="col-span-12 md:col-span-6 min-w-0 lg:pr-16 lg:pl-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-lg"
              >
                <p className="text-[10px] sm:text-xs font-bold tracking-[0.22em] uppercase text-champagne mb-2">
                  ABOUT HOTEL GOLDEN PAGODA
                </p>
                <h2 className="mt-2 text-2xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.02em] font-display text-ivory">
                  {activeItem.heading}
                </h2>
                <p className="mt-3 sm:mt-4 text-xs sm:text-lg uppercase tracking-wide font-medium text-champagne-light">
                  {activeItem.caption}
                </p>
                <p className="mt-3 sm:mt-4 text-xs sm:text-base leading-relaxed text-ivory/80">
                  {activeItem.text}
                </p>
                <Button
                  to={activeItem.to}
                  variant="outline"
                  className="mt-5 sm:mt-8 px-6 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-sm inline-flex items-center gap-3"
                >
                  <span>{activeItem.button}</span>
                </Button>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="col-span-12 md:col-span-6 min-w-0">
            <div className="h-[240px] sm:h-[340px] lg:h-[520px] w-full overflow-hidden bg-charcoal shadow-[0_10px_30px_rgba(51,43,40,0.18)] relative rounded-3xl border border-ivory/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.image}
                  initial={activeIndex === 0 ? false : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full"
                >
                  <picture className="block h-full w-full">
                    <source
                      type="image/webp"
                      srcSet={activeItem.srcSet}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                    <img
                      src={activeItem.image}
                      alt={activeItem.heading}
                      loading={activeIndex === 0 ? 'eager' : 'lazy'}
                      fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Mobile & Tablet Carousel Controls (hidden on laptop/desktop) */}
            <div className="mt-4 flex lg:hidden items-center justify-between gap-4">
              <div className="flex items-center gap-0.5">
                {ABOUT_HIGHLIGHTS.map((item, idx) => (
                  <button
                    key={item.heading}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View highlight ${idx + 1}`}
                    className="flex h-6 min-w-[24px] items-center justify-center px-1"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        activeIndex === idx ? 'w-7 bg-champagne' : 'w-2 bg-ivory/25 hover:bg-ivory/45'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevHighlight}
                  aria-label="Previous highlight"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 bg-charcoal text-ivory hover:border-champagne hover:text-champagne transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={nextHighlight}
                  aria-label="Next highlight"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 bg-charcoal text-ivory hover:border-champagne hover:text-champagne transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
