import { useState, useMemo, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { Filter, Sparkles, X, Heart, Scale } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import RoomCard from '../components/rooms/RoomCard'
import RoomFilterSidebar from '../components/rooms/RoomFilterSidebar'
import MobileFilterDrawer from '../components/rooms/MobileFilterDrawer'
import RoomRecommenderModal from '../components/rooms/RoomRecommenderModal'
import { ROOMS } from '../data/rooms'
import { useWishlist } from '../context/WishlistContext'
import { useCompare } from '../context/CompareContext'
import { useRecentlyViewed } from '../context/RecentlyViewedContext'
import { fadeUp, staggerContainer } from '../animations/variants'

export default function Rooms() {
  const [searchParams] = useSearchParams()

  const [selectedType, setSelectedType] = useState('All')
  const [priceRange, setPriceRange] = useState(100000)
  const [guestsFilter, setGuestsFilter] = useState(1)
  const [balconyOnly, setBalconyOnly] = useState(false)
  const [breakfastOnly, setBreakfastOnly] = useState(false)
  const [sortOption, setSortOption] = useState('recommended')

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)
  const [isRecommenderOpen, setIsRecommenderOpen] = useState(false)
  const [showSavedOnly, setShowSavedOnly] = useState(false)

  const { wishlist } = useWishlist()
  const { compareList } = useCompare()
  const { recentlyViewed } = useRecentlyViewed()

  const recentlyViewedRooms = useMemo(() => {
    return recentlyViewed
      .map((slug) => ROOMS.find((r) => r.slug === slug))
      .filter(Boolean)
  }, [recentlyViewed])

  // Handle URL Search Params
  useEffect(() => {
    const savedParam = searchParams.get('saved')
    const typeParam = searchParams.get('type')
    const guestsParam = searchParams.get('guests')

    if (savedParam === 'true') setShowSavedOnly(true)
    if (typeParam) setSelectedType(typeParam)
    if (guestsParam) setGuestsFilter(Number(guestsParam))
  }, [searchParams])

  const resetFilters = () => {
    setSelectedType('All')
    setPriceRange(100000)
    setGuestsFilter(1)
    setBalconyOnly(false)
    setBreakfastOnly(false)
    setSortOption('recommended')
    setShowSavedOnly(false)
  }

  // Filter & Sort Logic
  const filteredRooms = useMemo(() => {
    let result = ROOMS.filter((room) => {
      if (showSavedOnly && !wishlist.includes(room.slug)) return false
      if (selectedType !== 'All' && room.type !== selectedType) return false
      if (room.priceNum > priceRange) return false
      if (room.capacity < guestsFilter) return false
      if (balconyOnly && !room.balcony) return false
      if (breakfastOnly && !room.breakfast) return false
      return true
    })

    // Sorting
    if (sortOption === 'price-asc') {
      result.sort((a, b) => a.priceNum - b.priceNum)
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => b.priceNum - a.priceNum)
    } else if (sortOption === 'rating') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    }

    return result
  }, [selectedType, priceRange, guestsFilter, balconyOnly, breakfastOnly, sortOption, showSavedOnly, wishlist])

  return (
    <PageTransition>
      <Helmet>
        <title>Accommodations & Suites — Lagi Hotel</title>
        <meta
          name="description"
          content="Explore our luxury rooms, ocean view suites, private pool villas, and penthouses."
        />
      </Helmet>

      {/* Page Header */}
      <section className="container-lux pt-36 pb-12 sm:pt-44 sm:pb-16 text-center">
        <SectionHeading
          eyebrow="Accommodations"
          title="Sanctuaries & Suites"
          subtitle="Designed for restorative quietness, panoramic horizons, and refined coastal living."
          align="center"
        />

        {/* Top Action Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setIsRecommenderOpen(true)}
            className="flex items-center gap-2 rounded-full border border-champagne/40 bg-champagne/10 px-5 py-2 text-xs uppercase tracking-wider text-champagne hover:bg-champagne hover:text-obsidian transition-all shadow-md"
          >
            <Sparkles size={14} /> Find Your Perfect Room Quiz
          </button>

          <button
            onClick={() => setShowSavedOnly((prev) => !prev)}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs uppercase tracking-wider transition-all ${
              showSavedOnly
                ? 'bg-rose-600 text-white font-semibold'
                : 'border border-ivory/15 bg-mist text-ivory hover:border-champagne'
            }`}
          >
            <Heart size={14} className={showSavedOnly ? 'fill-current' : ''} />
            <span>My Wishlist ({wishlist.length})</span>
          </button>
        </div>
      </section>

      {/* Main Filtering & Room Grid Layout */}
      <section className="container-lux pb-28">
        {/* Mobile Filter Toggle Button */}
        <div className="flex items-center justify-between lg:hidden mb-6 border-b border-ivory/10 pb-4">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-champagne/30 bg-charcoal px-4 py-2.5 text-xs text-champagne"
          >
            <Filter size={16} /> Filter & Sort ({filteredRooms.length})
          </button>
          <span className="text-xs text-ivory/60">{filteredRooms.length} Rooms Available</span>
        </div>

        {/* Active Filter Chips */}
        {(selectedType !== 'All' || balconyOnly || breakfastOnly || showSavedOnly || guestsFilter > 1) && (
          <div className="flex flex-wrap items-center gap-2 mb-8 bg-charcoal/40 p-3 rounded-2xl border border-ivory/10">
            <span className="text-[11px] uppercase tracking-wider text-champagne font-medium mr-1">Active Filters:</span>
            {selectedType !== 'All' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-champagne/20 border border-champagne/40 px-3 py-1 text-xs text-champagne">
                Category: {selectedType} <X size={12} className="cursor-pointer" onClick={() => setSelectedType('All')} />
              </span>
            )}
            {showSavedOnly && (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-600/20 border border-rose-500/40 px-3 py-1 text-xs text-rose-300">
                Wishlist Only <X size={12} className="cursor-pointer" onClick={() => setShowSavedOnly(false)} />
              </span>
            )}
            {balconyOnly && (
              <span className="inline-flex items-center gap-1 rounded-full bg-mist px-3 py-1 text-xs text-ivory">
                Balcony Only <X size={12} className="cursor-pointer" onClick={() => setBalconyOnly(false)} />
              </span>
            )}
            {breakfastOnly && (
              <span className="inline-flex items-center gap-1 rounded-full bg-mist px-3 py-1 text-xs text-ivory">
                Breakfast Included <X size={12} className="cursor-pointer" onClick={() => setBreakfastOnly(false)} />
              </span>
            )}
            <button
              onClick={resetFilters}
              className="text-xs text-ivory/50 hover:text-champagne underline ml-auto"
            >
              Clear All
            </button>
          </div>
        )}

        <div className="flex gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <RoomFilterSidebar
            selectedType={selectedType}
            setSelectedType={setSelectedType}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            guestsFilter={guestsFilter}
            setGuestsFilter={setGuestsFilter}
            balconyOnly={balconyOnly}
            setBalconyOnly={setBalconyOnly}
            breakfastOnly={breakfastOnly}
            setBreakfastOnly={setBreakfastOnly}
            sortOption={sortOption}
            setSortOption={setSortOption}
            resetFilters={resetFilters}
            totalResults={filteredRooms.length}
          />

          {/* Room Cards Grid */}
          <div className="flex-1">
            {filteredRooms.length > 0 ? (
              <motion.div
                initial="hidden"
                animate="show"
                variants={staggerContainer(0.1)}
                className="grid grid-cols-1 gap-8 md:grid-cols-2"
              >
                {filteredRooms.map((room) => (
                  <RoomCard key={room.slug} room={room} />
                ))}
              </motion.div>
            ) : (
              <div className="rounded-3xl border border-ivory/10 bg-charcoal p-12 text-center flex flex-col items-center gap-4">
                <p className="font-display text-2xl text-ivory">No Rooms Match Your Criteria</p>
                <p className="text-xs text-ivory/60 max-w-md">
                  Try adjusting your price range, guest count, or filter settings to view available accommodations.
                </p>
                <button
                  onClick={resetFilters}
                  className="rounded-xl bg-champagne px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-obsidian"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Drawer */}
      <MobileFilterDrawer
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        guestsFilter={guestsFilter}
        setGuestsFilter={setGuestsFilter}
        balconyOnly={balconyOnly}
        setBalconyOnly={setBalconyOnly}
        breakfastOnly={breakfastOnly}
        setBreakfastOnly={setBreakfastOnly}
        sortOption={sortOption}
        setSortOption={setSortOption}
        resetFilters={resetFilters}
        totalResults={filteredRooms.length}
      />

      {/* Recently Viewed Rooms */}
      {recentlyViewedRooms.length > 0 && (
        <section className="container-lux pb-28 border-t border-ivory/10 pt-16">
          <SectionHeading
            eyebrow="Your History"
            title="Recently Viewed Rooms"
            subtitle="Sanctuaries you recently explored. Keep planning your perfect stay."
          />
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {recentlyViewedRooms.slice(0, 3).map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>
        </section>
      )}

      {/* Recommender Quiz Modal */}
      <RoomRecommenderModal
        isOpen={isRecommenderOpen}
        onClose={() => setIsRecommenderOpen(false)}
      />
    </PageTransition>
  )
}
