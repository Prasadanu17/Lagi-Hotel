import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Users, ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import toast from 'react-hot-toast'
import { siteConfig } from '../../config/siteConfig'
import { buildBookingUrl } from '../../utils/booking'

const HERO_SLIDES = [
  {
    src: '/assets/hotel/facade/IMG_6854.jpg',
    srcSet:
      '/assets/hotel/facade/IMG_6854-480w.webp 480w, /assets/hotel/facade/IMG_6854-768w.webp 768w, /assets/hotel/facade/IMG_6854-1024w.webp 1024w, /assets/hotel/facade/IMG_6854-1440w.webp 1440w',
    caption: 'Hotel Golden Pagoda · M.G. Marg, Gangtok',
  },
  {
    src: '/assets/hotel/king-large/IMG_4827.jpg',
    srcSet:
      '/assets/hotel/king-large/IMG_4827-480w.webp 480w, /assets/hotel/king-large/IMG_4827-768w.webp 768w, /assets/hotel/king-large/IMG_4827-1024w.webp 1024w, /assets/hotel/king-large/IMG_4827-1440w.webp 1440w',
    caption: 'King Large Suite · Himalayan Comfort',
  },
  {
    src: '/assets/hotel/facade/IMG_6873.jpg',
    srcSet:
      '/assets/hotel/facade/IMG_6873-480w.webp 480w, /assets/hotel/facade/IMG_6873-768w.webp 768w, /assets/hotel/facade/IMG_6873-1024w.webp 1024w',
    caption: 'Lobby & Common Spaces on M.G. Marg',
  },
  {
    src: '/assets/hotel/king/IMG_6992.jpg',
    srcSet:
      '/assets/hotel/king/IMG_6992-480w.webp 480w, /assets/hotel/king/IMG_6992-768w.webp 768w, /assets/hotel/king/IMG_6992-1024w.webp 1024w',
    caption: 'Thoughtfully Appointed King Rooms',
  },
]

export default function Hero() {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)

  const today = new Date().toISOString().split('T')[0]
  const dayAfter = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  const [checkIn, setCheckIn] = useState(today)
  const [checkOut, setCheckOut] = useState(dayAfter)
  const [guests, setGuests] = useState('2')

  const nextDayFrom = (dateStr) => {
    const base = dateStr ? new Date(`${dateStr}T00:00:00`) : new Date()
    base.setDate(base.getDate() + 1)
    return base.toISOString().split('T')[0]
  }
  const minCheckOut = nextDayFrom(checkIn || today)

  const handleCheckInChange = (val) => {
    setCheckIn(val)
    if (val && checkOut && checkOut <= val) {
      setCheckOut(nextDayFrom(val))
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
  }

  const handleBookNow = (e) => {
    e.preventDefault()
    if (!checkIn || checkIn < today) {
      toast.error('Check-in date cannot be in the past.')
      return
    }
    if (!checkOut || checkOut <= checkIn) {
      toast.error('Check-out date must be after check-in date.')
      return
    }
    const target = buildBookingUrl({ checkIn, checkOut, guests })
    if (target.external) {
      window.open(target.url, '_blank', 'noopener,noreferrer')
    } else {
      navigate(target.url)
    }
  }

  return (
    <section className="relative flex flex-col min-h-[100svh] lg:h-screen lg:min-h-[680px] w-full overflow-hidden bg-obsidian">
      {/* Full-Screen Background Photo Carousel */}
      <AnimatePresence mode="sync">
        <motion.div
          key={HERO_SLIDES[currentSlide].src}
          initial={currentSlide === 0 ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <picture className="block h-full w-full">
            <source type="image/webp" srcSet={HERO_SLIDES[currentSlide].srcSet} sizes="100vw" />
            <img
              src={HERO_SLIDES[currentSlide].src}
              alt={HERO_SLIDES[currentSlide].caption}
              loading={currentSlide === 0 ? 'eager' : 'lazy'}
              fetchPriority={currentSlide === 0 ? 'high' : 'auto'}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </picture>
        </motion.div>
      </AnimatePresence>

      {/* Dark Luxury Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1E1412]/65 via-[#1E1412]/45 to-[#1E1412]/80" />

      {/* Carousel Controls */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#1E1412]/50 text-white backdrop-blur-md transition-colors hover:border-[#800020] hover:bg-[#800020]"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#1E1412]/50 text-white backdrop-blur-md transition-colors hover:border-[#800020] hover:bg-[#800020]"
      >
        <ChevronRight size={20} />
      </button>

      {/* Foreground Content + Booking Date Bar */}
      <div className="relative z-10 container-lux flex flex-1 w-full flex-col justify-center items-center text-center pt-28 sm:pt-32 pb-12">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#1E1412]/60 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#FAF7F2] backdrop-blur-md"
          >
            <MapPin size={12} className="text-[#E5D5C3]" />
            <span>M.G. Marg, Gangtok · Sikkim</span>
          </motion.div>

          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-5 font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.05] text-white drop-shadow-md"
          >
            {siteConfig.name}
          </motion.h1>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-[#FAF7F2]/90"
          >
            Experience warm Himalayan hospitality on iconic M.G. Marg — featuring serene rooms, all-day dining, and our signature rooftop restaurant &amp; bar.
          </motion.p>
        </div>

        {/* Foreground Check-In / Check-Out + Prominent Book Now Bar */}
        <motion.form
          onSubmit={handleBookNow}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="mt-8 w-full max-w-5xl text-left grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 rounded-3xl border border-[#DDD0C2] bg-[#FAF7F2]/95 p-4 sm:p-5 shadow-2xl shadow-[#332B28]/25 backdrop-blur-xl"
        >
          <div className="lg:col-span-3 flex flex-col gap-1.5 rounded-2xl border border-[#DDD0C2] bg-white px-4 py-2.5 focus-within:border-[#800020] transition-colors">
            <label htmlFor="hero-checkin" className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#800020]">
              <Calendar size={12} />
              <span>Check-In</span>
            </label>
            <input
              id="hero-checkin"
              type="date"
              value={checkIn}
              min={today}
              onChange={(e) => handleCheckInChange(e.target.value)}
              required
              className="bg-transparent text-xs sm:text-sm text-[#332B28] outline-none"
            />
          </div>

          <div className="lg:col-span-3 flex flex-col gap-1.5 rounded-2xl border border-[#DDD0C2] bg-white px-4 py-2.5 focus-within:border-[#800020] transition-colors">
            <label htmlFor="hero-checkout" className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#800020]">
              <Calendar size={12} />
              <span>Check-Out</span>
            </label>
            <input
              id="hero-checkout"
              type="date"
              value={checkOut}
              min={minCheckOut}
              onChange={(e) => setCheckOut(e.target.value)}
              required
              className="bg-transparent text-xs sm:text-sm text-[#332B28] outline-none"
            />
          </div>

          <div className="lg:col-span-3 flex flex-col gap-1.5 rounded-2xl border border-[#DDD0C2] bg-white px-4 py-2.5 focus-within:border-[#800020] transition-colors">
            <label htmlFor="hero-guests" className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#800020]">
              <Users size={12} />
              <span>Guests</span>
            </label>
            <select
              id="hero-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="bg-transparent text-xs sm:text-sm text-[#332B28] outline-none"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n} className="bg-[#FAF7F2] text-[#332B28]">
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3 flex">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#800020] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-[#800020]/25 transition-all hover:bg-[#5C1025]"
            >
              <span>Book Now</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </motion.form>

        {/* Slide Dots + Active Caption */}
        <div className="mt-5 w-full max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#FAF7F2]/80">
            {HERO_SLIDES[currentSlide].caption}
          </span>
          <div className="flex items-center gap-0.5">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className="flex h-6 min-w-[24px] items-center justify-center px-1"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === idx ? 'w-7 bg-[#800020]' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
