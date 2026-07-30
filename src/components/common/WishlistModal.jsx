import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Trash2, Scale, ArrowRight } from 'lucide-react'
import { useWishlist } from '../../context/WishlistContext'
import { useCompare } from '../../context/CompareContext'
import { ROOMS } from '../../data/rooms'

export default function WishlistModal({ isOpen, onClose, onSelectRoom }) {
  const { wishlist, toggleWishlist } = useWishlist()
  const { toggleCompare } = useCompare()

  if (!isOpen) return null

  const savedRooms = ROOMS.filter((r) => wishlist.includes(r.slug))

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
          className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-ivory/10 pb-4 mb-6">
            <div className="flex items-center gap-2 text-ivory">
              <Heart size={20} className="text-rose-500 fill-current" />
              <h3 className="font-display text-2xl">My Saved Rooms ({savedRooms.length})</h3>
            </div>
            <button onClick={onClose} className="rounded-full bg-mist p-1.5 text-ivory/70 hover:text-ivory">
              <X size={18} />
            </button>
          </div>

          {/* List of Saved Rooms */}
          {savedRooms.length > 0 ? (
            <div className="flex flex-col gap-4">
              {savedRooms.map((room) => (
                <div
                  key={room.slug}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-ivory/10 bg-obsidian p-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-20 w-24 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <span className="text-[10px] uppercase text-champagne font-medium">{room.type}</span>
                      <h4 className="font-display text-lg text-ivory">{room.name}</h4>
                      <p className="text-xs text-champagne font-display">{room.price} / night</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => toggleCompare(room.slug, room.name)}
                      title="Add to compare"
                      className="rounded-xl border border-ivory/15 bg-mist p-2 text-ivory/80 hover:text-champagne transition-colors"
                    >
                      <Scale size={16} />
                    </button>
                    <button
                      onClick={() => toggleWishlist(room.slug, room.name)}
                      title="Remove from wishlist"
                      className="rounded-xl border border-ivory/15 bg-mist p-2 text-ivory/80 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                    <button
                      onClick={() => {
                        onClose()
                        if (onSelectRoom) onSelectRoom(room)
                      }}
                      className="inline-flex items-center gap-1 rounded-xl bg-champagne px-3.5 py-2 text-xs font-medium text-obsidian uppercase tracking-wider"
                    >
                      <span>View</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-xs text-ivory/60 flex flex-col items-center gap-3">
              <Heart size={36} className="text-ivory/20" />
              <p>You have no saved rooms in your wishlist yet.</p>
              <p className="text-ivory/40">Click the heart icon on any room card to save it for later.</p>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
