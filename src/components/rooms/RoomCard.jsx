import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Scale, Users, Maximize, Check, ArrowRight, Eye, ChevronLeft, ChevronRight } from 'lucide-react'
import LazyImage from '../ui/LazyImage'
import { useWishlist } from '../../context/WishlistContext'
import { useCompare } from '../../context/CompareContext'
import BookingFormModal from '../booking/BookingFormModal'
import RoomDetailModal from './RoomDetailModal'

export default function RoomCard({ room }) {
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { toggleCompare, isCompared } = useCompare()
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [slideIndex, setSlideIndex] = useState(0)

  const slides =
    room.gallery && room.gallery.length > 0
      ? room.gallery
      : [room.image, room.secondaryImage].filter(Boolean)

  const prevSlide = (e) => {
    e.stopPropagation()
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const nextSlide = (e) => {
    e.stopPropagation()
    setSlideIndex((prev) => (prev + 1) % slides.length)
  }

  const saved = isWishlisted(room.slug)
  const compared = isCompared(room.slug)

  return (
    <>
      <motion.article
        className="group relative flex flex-col overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal/70 transition-all duration-500 hover:border-champagne/40 shadow-xl"
      >
        {/* Room Photo Carousel Container */}
        <div className="relative h-72 sm:h-80 w-full overflow-hidden">
          {(() => {
            const activeSrc = slides[slideIndex] || room.image
            const has640 =
              activeSrc === '/assets/hotel/king-large/IMG_4827.jpg' ||
              activeSrc === '/assets/hotel/king/IMG_6992.jpg' ||
              activeSrc === '/assets/hotel/queen/IMG_7029.jpg'
            const base = activeSrc.replace(/\.(jpe?g|png)$/i, '')
            return (
              <LazyImage
                src={activeSrc}
                srcSet={has640 ? `${base}-640w.webp 640w, ${base}.webp 1440w` : undefined}
                sizes={has640 ? '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw' : undefined}
                alt={`${room.name} — photo ${slideIndex + 1}`}
                className="h-full w-full object-cover"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
              />
            )
          })()}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1412]/80 via-[#1E1412]/15 to-transparent" />

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous room photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-ivory/20 bg-obsidian/80 text-ivory opacity-90 sm:opacity-0 transition-opacity duration-300 sm:group-hover:opacity-100 hover:border-champagne hover:text-champagne"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next room photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-ivory/20 bg-obsidian/80 text-ivory opacity-90 sm:opacity-0 transition-opacity duration-300 sm:group-hover:opacity-100 hover:border-champagne hover:text-champagne"
              >
                <ChevronRight size={16} />
              </button>

              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex items-center gap-0.5">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSlideIndex(idx)
                    }}
                    aria-label={`View photo ${idx + 1}`}
                    className="flex h-6 min-w-[24px] items-center justify-center px-1"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all ${
                        slideIndex === idx ? 'w-5 bg-champagne' : 'w-1.5 bg-ivory/40 hover:bg-ivory/70'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Top Badges */}
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="rounded-full bg-[#FAF7F2]/90 backdrop-blur-md px-3 py-1 text-[11px] font-semibold tracking-wider text-[#800020] uppercase border border-[#DDD0C2]">
              {room.type}
            </span>
            {room.breakfast && (
              <span className="rounded-full bg-emerald-950/85 backdrop-blur-md px-2.5 py-1 text-[10px] text-emerald-200 border border-emerald-500/30">
                Breakfast Included
              </span>
            )}
          </div>

          {/* Action Buttons: Wishlist & Compare */}
          <div className="absolute right-4 top-4 flex items-center gap-2 z-10">
            <button
              onClick={() => toggleCompare(room.slug, room.name)}
              title={compared ? 'Remove from Compare' : 'Add to Compare'}
              className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all ${
                compared
                  ? 'bg-champagne text-obsidian shadow-md'
                  : 'bg-obsidian/70 text-ivory/80 hover:bg-obsidian hover:text-champagne border border-ivory/15'
              }`}
            >
              <Scale size={16} />
            </button>

            <button
              onClick={() => toggleWishlist(room.slug, room.name)}
              title={saved ? 'Remove from Wishlist' : 'Save to Wishlist'}
              className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all ${
                saved
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'bg-obsidian/70 text-ivory/80 hover:bg-obsidian hover:text-rose-400 border border-ivory/15'
              }`}
            >
              <Heart size={16} className={saved ? 'fill-current' : ''} />
            </button>
          </div>

          {/* Bottom Overlay Specs */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1412]/75 backdrop-blur-sm px-3 py-1 border border-white/15">
              <Maximize size={13} className="text-[#E5D5C3]" /> {room.size}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1412]/75 backdrop-blur-sm px-3 py-1 border border-white/15">
              <Users size={13} className="text-[#E5D5C3]" /> {room.occupancy}
            </span>
          </div>
        </div>

        {/* Room Body */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-champagne-light">
                {room.bedType}
              </span>
              {room.rating && (
                <span className="text-xs font-semibold text-champagne flex items-center gap-1">
                  ★ {room.rating} <span className="text-ivory/75 font-normal">({room.reviewsCount})</span>
                </span>
              )}
            </div>

            <Link to={`/rooms/${room.slug}`} className="block">
              <h3 className="mt-1 font-display text-2xl text-ivory group-hover:text-champagne transition-colors duration-300">
                {room.name}
              </h3>
            </Link>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ivory/80 line-clamp-2">
              {room.description}
            </p>

            {/* Quick Amenities Chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {room.amenities.slice(0, 4).map((amenity) => (
                <span
                  key={amenity}
                  className="inline-flex items-center gap-1 rounded-md bg-mist px-2 py-0.5 text-[11px] text-ivory/80 border border-ivory/10"
                >
                  <Check size={10} className="text-champagne" /> {amenity}
                </span>
              ))}
            </div>
          </div>

          {/* Pricing & Footer Actions */}
          <div className="mt-6 pt-5 border-t border-ivory/10 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-ivory/75">eZee PMS</span>
              <div className="font-display text-lg font-normal text-champagne">
                Live Rates &amp; Availability
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                to={`/rooms/${room.slug}`}
                className="rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-2.5 text-xs text-ivory hover:border-champagne hover:text-champagne transition-colors flex items-center gap-1"
              >
                <Eye size={14} /> Details
              </Link>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="inline-flex items-center gap-1 rounded-xl bg-champagne px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-obsidian shadow-md hover:bg-champagne-light transition-colors"
              >
                <span>Book Now</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </motion.article>

      {/* Modals */}
      <RoomDetailModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        room={room}
      />

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedRoom={room}
      />
    </>
  )
}
