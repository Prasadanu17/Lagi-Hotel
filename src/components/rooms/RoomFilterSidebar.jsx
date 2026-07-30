import { ROOM_TYPES } from '../../data/rooms'
import { Filter, RotateCcw, Check } from 'lucide-react'

export default function RoomFilterSidebar({
  selectedType,
  setSelectedType,
  priceRange,
  setPriceRange,
  guestsFilter,
  setGuestsFilter,
  balconyOnly,
  setBalconyOnly,
  breakfastOnly,
  setBreakfastOnly,
  sortOption,
  setSortOption,
  resetFilters,
  totalResults,
}) {
  return (
    <aside className="hidden lg:block w-72 shrink-0 rounded-3xl border border-ivory/10 bg-charcoal/60 p-6 backdrop-blur-md self-start sticky top-28">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
        <div className="flex items-center gap-2 text-ivory">
          <Filter size={18} className="text-champagne" />
          <h3 className="font-display text-lg">Filter Rooms</h3>
        </div>
        <button
          onClick={resetFilters}
          className="flex items-center gap-1 text-xs text-ivory/50 hover:text-champagne transition-colors"
        >
          <RotateCcw size={12} /> Reset
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-6">
        {/* Sort By */}
        <div>
          <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
            Sort By
          </label>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3 py-2 text-xs text-ivory focus:border-champagne focus:outline-none"
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="popularity">Most Popular</option>
          </select>
        </div>

        {/* Room Type */}
        <div>
          <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
            Category
          </label>
          <div className="flex flex-col gap-1.5">
            {ROOM_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition-colors ${
                  selectedType === type
                    ? 'bg-champagne text-obsidian font-medium'
                    : 'text-ivory/70 hover:bg-mist hover:text-ivory'
                }`}
              >
                <span>{type === 'All' ? 'All Categories' : type}</span>
                {selectedType === type && <Check size={14} />}
              </button>
            ))}
          </div>
        </div>

        {/* Price Slider */}
        <div>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="uppercase tracking-wider text-champagne font-medium">Max Price</span>
            <span className="text-ivory font-display font-medium">₹{priceRange.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={10000}
            max={100000}
            step={5000}
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="w-full accent-champagne cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-ivory/40 mt-1">
            <span>₹10,000</span>
            <span>₹1,00,000</span>
          </div>
        </div>

        {/* Guests */}
        <div>
          <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
            Minimum Guest Capacity
          </label>
          <div className="flex items-center justify-between rounded-xl border border-ivory/15 bg-obsidian px-4 py-2">
            <span className="text-xs text-ivory">{guestsFilter} {guestsFilter === 1 ? 'Guest' : 'Guests'}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setGuestsFilter(Math.max(1, guestsFilter - 1))}
                className="flex h-6 w-6 items-center justify-center rounded-lg bg-mist text-ivory hover:bg-champagne hover:text-obsidian"
              >
                -
              </button>
              <button
                onClick={() => setGuestsFilter(Math.min(6, guestsFilter + 1))}
                className="flex h-6 w-6 items-center justify-center rounded-lg bg-mist text-ivory hover:bg-champagne hover:text-obsidian"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-col gap-3 pt-2 border-t border-ivory/10">
          <label className="flex items-center justify-between text-xs text-ivory cursor-pointer">
            <span>Private Balcony</span>
            <input
              type="checkbox"
              checked={balconyOnly}
              onChange={(e) => setBalconyOnly(e.target.checked)}
              className="accent-champagne h-4 w-4 rounded cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between text-xs text-ivory cursor-pointer">
            <span>Breakfast Included</span>
            <input
              type="checkbox"
              checked={breakfastOnly}
              onChange={(e) => setBreakfastOnly(e.target.checked)}
              className="accent-champagne h-4 w-4 rounded cursor-pointer"
            />
          </label>
        </div>

        {/* Results Counter */}
        <div className="pt-4 border-t border-ivory/10 text-center text-xs text-ivory/60">
          Showing <span className="text-champagne font-semibold">{totalResults}</span> rooms available
        </div>
      </div>
    </aside>
  )
}
