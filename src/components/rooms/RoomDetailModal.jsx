import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Scale, Check, Maximize, Users, Calendar, ShieldCheck } from 'lucide-react'
import LazyImage from '../ui/LazyImage'
import VirtualTourViewer from './VirtualTourViewer'
import BookingFormModal from '../booking/BookingFormModal'
import { useWishlist } from '../../context/WishlistContext'
import { useCompare } from '../../context/CompareContext'
import { useRecentlyViewed } from '../../context/RecentlyViewedContext'

export default function RoomDetailModal({ isOpen, onClose, room }) {
  const [activeTab, setActiveTab] = useState('overview') // overview, virtual-tour, policies
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  const { toggleWishlist, isWishlisted } = useWishlist()
  const { toggleCompare, isCompared } = useCompare()
  const { addRecentlyViewed } = useRecentlyViewed()

  useEffect(() => {
    if (isOpen && room?.slug) {
      addRecentlyViewed(room.slug)
    }
  }, [isOpen, room?.slug, addRecentlyViewed])

  if (!isOpen || !room) return null

  const saved = isWishlisted(room.slug)
  const compared = isCompared(room.slug)

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-obsidian/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8 shadow-2xl shadow-black/90"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-ivory/10 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-champagne/10 border border-champagne/30 px-3 py-1 text-xs text-champagne font-medium uppercase">
                {room.type}
              </span>
              {room.breakfast && (
                <span className="rounded-full bg-emerald-950/60 border border-emerald-500/20 px-2.5 py-1 text-[11px] text-emerald-400">
                  Breakfast Included
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleCompare(room.slug, room.name)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-all ${
                  compared ? 'bg-champagne text-obsidian font-semibold' : 'border border-ivory/15 bg-mist text-ivory'
                }`}
              >
                <Scale size={14} /> {compared ? 'Compared' : 'Compare'}
              </button>
              <button
                onClick={() => toggleWishlist(room.slug, room.name)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-all ${
                  saved ? 'bg-rose-600 text-white font-semibold' : 'border border-ivory/15 bg-mist text-ivory'
                }`}
              >
                <Heart size={14} className={saved ? 'fill-current' : ''} /> {saved ? 'Saved' : 'Save'}
              </button>
              <button
                onClick={onClose}
                className="rounded-full bg-mist p-2 text-ivory/70 hover:text-ivory"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Room Title & Pricing */}
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
            <h2 className="font-display text-3xl sm:text-4xl text-ivory">{room.name}</h2>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-3xl text-champagne">{room.price}</span>
              <span className="text-xs text-ivory/50">/ night</span>
            </div>
          </div>

          {/* Main Image Banner */}
          <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl mb-6">
            <LazyImage src={room.image} alt={room.name} className="h-full w-full object-cover" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-ivory">
              <span className="inline-flex items-center gap-1 rounded-full bg-obsidian/80 backdrop-blur-md px-3 py-1 border border-ivory/10">
                <Maximize size={14} className="text-champagne" /> {room.size}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-obsidian/80 backdrop-blur-md px-3 py-1 border border-ivory/10">
                <Users size={14} className="text-champagne" /> {room.occupancy}
              </span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-ivory/10 gap-6 mb-6">
            {[
              { id: 'overview', label: 'Overview & Amenities' },
              { id: 'virtual-tour', label: '360° Virtual Tour' },
              { id: 'policies', label: 'Policies' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`pb-2.5 text-xs uppercase tracking-wider font-medium transition-all ${
                  activeTab === t.id ? 'border-b-2 border-champagne text-champagne' : 'text-ivory/60 hover:text-ivory'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Overview */}
          {activeTab === 'overview' && (
            <div className="flex flex-col gap-6">
              <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">{room.description}</p>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-champagne mb-3">Included Suite Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {room.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-2 rounded-xl bg-obsidian p-2.5 text-xs text-ivory border border-ivory/5">
                      <Check size={14} className="text-champagne" /> {a}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Virtual Tour */}
          {activeTab === 'virtual-tour' && (
            <VirtualTourViewer tourImage={room.virtualTourImage || room.image} roomName={room.name} />
          )}

          {/* Tab 3: Policies */}
          {activeTab === 'policies' && (
            <div className="flex flex-col gap-3 rounded-2xl bg-obsidian p-5 text-xs text-ivory/80">
              {room.policies.map((p, i) => (
                <div key={i} className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-champagne" /> {p}
                </div>
              ))}
            </div>
          )}

          {/* Bottom Action Footer */}
          <div className="mt-8 pt-6 border-t border-ivory/10 flex items-center justify-between">
            <span className="text-xs text-emerald-400 flex items-center gap-1">
              <ShieldCheck size={14} /> Free cancellation up to 48h
            </span>
            <button
              onClick={() => setIsBookingOpen(true)}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-champagne via-champagne-light to-champagne px-6 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian shadow-lg shadow-champagne/20 hover:shadow-champagne/40 transition-all"
            >
              <Calendar size={16} /> Book This Suite
            </button>
          </div>
        </motion.div>

        <BookingFormModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          selectedRoom={room}
        />
      </div>
    </AnimatePresence>
  )
}
