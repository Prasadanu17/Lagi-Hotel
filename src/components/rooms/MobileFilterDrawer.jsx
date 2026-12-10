import { motion, AnimatePresence } from 'framer-motion'
import { X, Filter, RotateCcw } from 'lucide-react'
import { ROOM_TYPES } from '../../data/rooms'

export default function MobileFilterDrawer({
  isOpen,
  onClose,
  selectedType,
  setSelectedType,
  priceRange,
  setPriceRange,
  guestsFilter: _guestsFilter,
  setGuestsFilter: _setGuestsFilter,
  balconyOnly,
  setBalconyOnly,
  breakfastOnly,
  setBreakfastOnly,
  sortOption,
  setSortOption,
  resetFilters,
  totalResults,
}) {
  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center lg:hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-obsidian/85 backdrop-blur-md"
        />

        {/* Drawer Window */}
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-champagne/30 bg-charcoal p-6 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-champagne" />
              <h3 className="font-display text-xl text-ivory">Filter Suites</h3>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 text-xs text-ivory/50 hover:text-champagne"
              >
                <RotateCcw size={12} /> Reset
              </button>
              <button onClick={onClose} className="rounded-full bg-mist p-1.5 text-ivory/70">
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-6">
            {/* Sort */}
            <div>
              <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
                Sort By
              </label>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3 py-2.5 text-xs text-ivory"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Category Chips */}
            <div>
              <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {ROOM_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`rounded-full px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                      selectedType === type
                        ? 'bg-champagne text-obsidian font-semibold'
                        : 'bg-mist text-ivory/70 border border-ivory/10'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="uppercase text-champagne">Max Price</span>
                <span className="text-ivory font-display">₹{priceRange.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={10000}
                max={100000}
                step={5000}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-champagne"
              />
            </div>

            {/* Checkboxes */}
            <div className="flex flex-col gap-3 pt-2 border-t border-ivory/10">
              <label className="flex items-center justify-between text-xs text-ivory">
                <span>Private Balcony</span>
                <input
                  type="checkbox"
                  checked={balconyOnly}
                  onChange={(e) => setBalconyOnly(e.target.checked)}
                  className="accent-champagne h-4 w-4"
                />
              </label>
              <label className="flex items-center justify-between text-xs text-ivory">
                <span>Breakfast Included</span>
                <input
                  type="checkbox"
                  checked={breakfastOnly}
                  onChange={(e) => setBreakfastOnly(e.target.checked)}
                  className="accent-champagne h-4 w-4"
                />
              </label>
            </div>

            {/* Apply Button */}
            <button
              onClick={onClose}
              className="mt-4 rounded-xl bg-champagne py-3.5 text-xs font-semibold uppercase tracking-widest text-obsidian shadow-lg"
            >
              Show {totalResults} Rooms
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
