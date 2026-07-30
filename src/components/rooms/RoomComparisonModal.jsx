import { motion, AnimatePresence } from 'framer-motion'
import { X, Scale, Check, Minus, Trash2 } from 'lucide-react'
import { useCompare } from '../../context/CompareContext'
import { ROOMS } from '../../data/rooms'

export default function RoomComparisonModal() {
  const { compareList, isCompareOpen, setIsCompareOpen, clearCompare, toggleCompare } = useCompare()

  if (compareList.length === 0) return null

  const selectedRooms = ROOMS.filter((r) => compareList.includes(r.slug))

  return (
    <>
      {/* Floating Bar when 1-3 items selected */}
      {!isCompareOpen && (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 rounded-full border border-champagne/40 bg-obsidian-soft/95 px-5 py-3 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-center gap-2 text-xs text-ivory">
            <Scale size={16} className="text-champagne" />
            <span>
              Comparing <strong className="text-champagne font-display">{compareList.length}</strong> / 3 Rooms
            </span>
          </div>

          <button
            onClick={() => setIsCompareOpen(true)}
            className="rounded-full bg-champagne px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-obsidian shadow-md hover:bg-champagne-light transition-colors"
          >
            View Comparison
          </button>

          <button
            onClick={clearCompare}
            title="Clear all"
            className="text-ivory/50 hover:text-rose-400 transition-colors p-1"
          >
            <Trash2 size={14} />
          </button>
        </motion.div>
      )}

      {/* Full Modal Window */}
      <AnimatePresence>
        {isCompareOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCompareOpen(false)}
              className="fixed inset-0 bg-obsidian/90 backdrop-blur-md"
            />

            {/* Content Table Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-ivory/10 pb-4 mb-6">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-champagne">Side-By-Side Specs</span>
                  <h3 className="font-display text-2xl text-ivory">Room Comparison</h3>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={clearCompare}
                    className="text-xs text-ivory/50 hover:text-rose-400 flex items-center gap-1"
                  >
                    <Trash2 size={14} /> Clear All
                  </button>
                  <button
                    onClick={() => setIsCompareOpen(false)}
                    className="rounded-full bg-mist p-2 text-ivory/70 hover:text-ivory"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Comparison Table Grid */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm text-ivory">
                  <thead>
                    <tr className="border-b border-ivory/10">
                      <th className="p-3 w-1/4 text-champagne uppercase text-[11px] tracking-wider font-medium">
                        Feature / Spec
                      </th>
                      {selectedRooms.map((room) => (
                        <th key={room.slug} className="p-3 min-w-[200px] align-top">
                          <div className="flex flex-col gap-2">
                            <img
                              src={room.image}
                              alt={room.name}
                              className="h-28 w-full rounded-xl object-cover"
                            />
                            <div className="flex items-center justify-between">
                              <span className="font-display text-base text-ivory font-normal">{room.name}</span>
                              <button
                                onClick={() => toggleCompare(room.slug, room.name)}
                                className="text-ivory/40 hover:text-rose-400"
                              >
                                <X size={14} />
                              </button>
                            </div>
                            <span className="text-champagne font-display text-lg font-medium">{room.price}</span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ivory/5">
                    <tr>
                      <td className="p-3 text-ivory/60 font-medium">Room Category</td>
                      {selectedRooms.map((r) => (
                        <td key={r.slug} className="p-3 text-ivory font-medium">{r.type}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 text-ivory/60 font-medium">Size</td>
                      {selectedRooms.map((r) => (
                        <td key={r.slug} className="p-3 text-ivory">{r.size}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 text-ivory/60 font-medium">Capacity</td>
                      {selectedRooms.map((r) => (
                        <td key={r.slug} className="p-3 text-ivory">{r.occupancy}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 text-ivory/60 font-medium">Bed Type</td>
                      {selectedRooms.map((r) => (
                        <td key={r.slug} className="p-3 text-ivory">{r.bedType}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 text-ivory/60 font-medium">Breakfast Included</td>
                      {selectedRooms.map((r) => (
                        <td key={r.slug} className="p-3 text-emerald-400">
                          {r.breakfast ? <Check size={16} /> : <Minus size={16} className="text-ivory/30" />}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 text-ivory/60 font-medium">Private Balcony / Terrace</td>
                      {selectedRooms.map((r) => (
                        <td key={r.slug} className="p-3 text-emerald-400">
                          {r.balcony ? <Check size={16} /> : <Minus size={16} className="text-ivory/30" />}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 text-ivory/60 font-medium">Air Conditioning</td>
                      {selectedRooms.map((r) => (
                        <td key={r.slug} className="p-3 text-emerald-400">
                          {r.ac ? <Check size={16} /> : <Minus size={16} className="text-ivory/30" />}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 text-ivory/60 font-medium">Butler Service</td>
                      {selectedRooms.map((r) => (
                        <td key={r.slug} className="p-3 text-ivory">
                          {r.features?.roomService || '24/7 Room Service'}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
