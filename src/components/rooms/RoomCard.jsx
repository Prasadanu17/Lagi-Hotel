import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Scale, Users, Maximize, Check, ArrowRight, Eye } from 'lucide-react'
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
  const [isHovered, setIsHovered] = useState(false)

  const saved = isWishlisted(room.slug)
  const compared = isCompared(room.slug)

  return (
    <>
      <motion.article
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex flex-col overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal/70 transition-all duration-500 hover:border-champagne/40 shadow-xl"
      >
        {/* Room Image Container */}
        <div className="relative h-72 sm:h-80 w-full overflow-hidden">
          <LazyImage
            src={isHovered && room.secondaryImage ? room.secondaryImage : room.image}
            alt={room.name}
            className="h-full w-full object-cover"
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

          {/* Top Badges */}
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="rounded-full bg-obsidian/80 backdrop-blur-md px-3 py-1 text-[11px] font-medium tracking-wider text-champagne uppercase border border-champagne/20">
              {room.type}
            </span>
            {room.breakfast && (
              <span className="rounded-full bg-emerald-950/80 backdrop-blur-md px-2.5 py-1 text-[10px] text-emerald-400 border border-emerald-500/20">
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
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-ivory/90">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian/70 backdrop-blur-sm px-3 py-1 border border-ivory/10">
              <Maximize size={13} className="text-champagne" /> {room.size}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian/70 backdrop-blur-sm px-3 py-1 border border-ivory/10">
              <Users size={13} className="text-champagne" /> {room.occupancy}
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
                  ★ {room.rating} <span className="text-ivory/40 font-normal">({room.reviewsCount})</span>
                </span>
              )}
            </div>

            <h3
              onClick={() => setIsDetailOpen(true)}
              className="mt-1 font-display text-2xl text-ivory group-hover:text-champagne transition-colors duration-300 cursor-pointer"
            >
              {room.name}
            </h3>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ivory/65 line-clamp-2">
              {room.description}
            </p>

            {/* Quick Amenities Chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {room.amenities.slice(0, 4).map((amenity) => (
                <span
                  key={amenity}
                  className="inline-flex items-center gap-1 rounded-md bg-mist px-2 py-0.5 text-[11px] text-ivory/70 border border-ivory/5"
                >
                  <Check size={10} className="text-champagne" /> {amenity}
                </span>
              ))}
            </div>
          </div>

          {/* Pricing & Footer Actions */}
          <div className="mt-6 pt-5 border-t border-ivory/10 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-ivory/50">Starting from</span>
              <div className="font-display text-2xl font-normal text-champagne">
                {room.price} <span className="text-xs font-sans text-ivory/50 font-normal">/ night</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsDetailOpen(true)}
                className="rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-2.5 text-xs text-ivory hover:border-champagne hover:text-champagne transition-colors flex items-center gap-1"
              >
                <Eye size={14} /> View
              </button>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="inline-flex items-center gap-1 rounded-xl bg-champagne px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-obsidian shadow-md hover:bg-champagne-light transition-colors"
              >
                <span>Book</span>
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
