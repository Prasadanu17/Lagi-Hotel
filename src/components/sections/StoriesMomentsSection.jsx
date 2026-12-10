import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Instagram, ArrowUpRight } from 'lucide-react'
import LazyImage from '../ui/LazyImage'
import { GALLERY_IMAGES } from '../../data/content'
import { siteConfig } from '../../config/siteConfig'
import { fadeUp, VIEWPORT_REPLAY } from '../../animations/variants'

export default function StoriesMomentsSection() {
  const [isPaused, setIsPaused] = useState(false)
  const trackRef = useRef(null)
  const directionRef = useRef(1)

  useEffect(() => {
    const el = trackRef.current
    if (!el || isPaused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let rafId = 0
    let lastTime = performance.now()

    const step = (now) => {
      const dt = Math.min(50, now - lastTime)
      lastTime = now
      const maxScroll = el.scrollWidth - el.clientWidth
      if (maxScroll > 0) {
        el.scrollLeft += directionRef.current * (dt * 0.022)
        if (el.scrollLeft >= maxScroll - 1) {
          directionRef.current = -1
        } else if (el.scrollLeft <= 1) {
          directionRef.current = 1
        }
      }
      rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [isPaused])

  return (
    <section className="container-lux py-10 sm:py-14 border-t border-ivory/10">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_REPLAY}
        className="mx-auto max-w-4xl rounded-3xl border border-ivory/10 bg-charcoal/70 p-6 sm:p-8 backdrop-blur-sm"
      >
        {/* Compact Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-champagne font-medium">
              <Instagram size={13} />
              <span>@hotelgoldenpagoda</span>
            </div>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl text-ivory">
              Stories &amp; Moments
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-champagne/40 bg-champagne/10 px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-champagne transition-colors hover:bg-champagne hover:text-obsidian"
            >
              <span>Follow</span>
              <ArrowUpRight size={13} />
            </a>
            <Link
              to="/gallery"
              className="inline-flex items-center rounded-full border border-ivory/15 bg-obsidian/60 px-4 py-2 text-[11px] uppercase tracking-wider text-ivory/80 transition-colors hover:border-champagne/40 hover:text-ivory"
            >
              Gallery
            </Link>
          </div>
        </div>

        {/* Slow Unique-Image Auto-Scroll Strip */}
        <div
          className="relative overflow-hidden rounded-2xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Soft edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-charcoal/90 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-charcoal/90 to-transparent" />

          <div
            ref={trackRef}
            className="flex gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {GALLERY_IMAGES.map((item) => (
              <Link
                key={item.src}
                to="/gallery"
                className="group relative block h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-xl border border-ivory/10 bg-obsidian"
              >
                <LazyImage
                  src={item.src}
                  alt={item.title || `${item.category} — Stories & Moments`}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-[#5C1025]/75 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Instagram size={16} className="text-[#FAF7F2]" />
                  <span className="text-[10px] uppercase tracking-wider text-white font-medium text-center px-1">
                    {item.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
