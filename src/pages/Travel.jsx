import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Compass, Navigation, X, Search, MapPin, Car } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import ImmersiveSection from '../components/ui/ImmersiveSection'
import Button from '../components/ui/Button'
import LazyImage from '../components/ui/LazyImage'
import AITravelPlanner from '../components/travel/AITravelPlanner'
import SikkimGuidelinesSection from '../components/travel/SikkimGuidelinesSection'
import { TRAVEL_DESTINATIONS } from '../data/travel'
import { NEARBY_ATTRACTIONS, ATTRACTION_CATEGORIES } from '../data/attractions'
import { fadeUp, staggerContainer } from '../animations/variants'

const DESTINATION_FILTERS = [
  'All',
  'Spiritual',
  'Heritage',
  'Wildlife',
  'Nature',
  'Alpine',
  'Adventure',
  'Village',
  'Town',
]

const DISTRICT_CATEGORIES = {
  gangtok: ['Spiritual', 'Heritage', 'Town', 'Nature'],
  geyzng: ['Nature', 'Spiritual', 'Heritage', 'Village'],
  mnagan: ['Alpine', 'Adventure', 'Nature', 'Spiritual'],
  namchi: ['Spiritual', 'Heritage', 'Nature', 'Town'],
  pakyong: ['Nature', 'Adventure', 'Village', 'Heritage'],
  soreng: ['Wildlife', 'Nature', 'Village', 'Spiritual'],
}

export default function Travel() {
  const [selectedDestFilter, setSelectedDestFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedNearbyCategory, setSelectedNearbyCategory] = useState('All')
  const [selectedModalPlace, setSelectedModalPlace] = useState(null)

  const filteredDestinations = TRAVEL_DESTINATIONS.filter((d) => {
    const cats = DISTRICT_CATEGORIES[d.slug] || []
    const matchesCategory =
      selectedDestFilter === 'All' ||
      cats.includes(selectedDestFilter) ||
      d.description.toLowerCase().includes(selectedDestFilter.toLowerCase())

    const q = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.region.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q)

    return matchesCategory && matchesSearch
  })

  const filteredNearby =
    selectedNearbyCategory === 'All'
      ? NEARBY_ATTRACTIONS
      : NEARBY_ATTRACTIONS.filter((a) => a.category === selectedNearbyCategory)

  return (
    <PageTransition>
      <Helmet>
        <title>Travel & Regional Discovery — Hotel Golden Pagoda</title>
        <meta
          name="description"
          content="Explore nearby hill towns, tea terraces, heritage spots, interactive hotel maps, and custom travel itineraries."
        />
      </Helmet>

      <section className="container-lux pb-8 pt-4 text-center">
        {/* Search Input */}
        <div className="mx-auto max-w-md relative mt-4">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-champagne" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Sikkim districts or places..."
            className="w-full rounded-full border border-ivory/15 bg-charcoal/80 pl-11 pr-4 py-3 text-xs text-ivory placeholder:text-ivory/40 focus:border-champagne focus:outline-none"
          />
        </div>

        {/* Destination Category Filters */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {DESTINATION_FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedDestFilter(cat)}
              className={`rounded-full px-5 py-2 text-xs uppercase tracking-widest transition-all ${
                selectedDestFilter === cat
                  ? 'bg-champagne text-obsidian font-semibold shadow-md shadow-champagne/10'
                  : 'bg-mist text-ivory/70 border border-ivory/10 hover:text-ivory'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Regional Destination Cards */}
      <section id="districts" className="container-lux pb-20 scroll-mt-28">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerContainer(0.1)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredDestinations.map((dest) => (
            <motion.article
              key={dest.slug}
              variants={fadeUp}
              onClick={() => setSelectedModalPlace(dest)}
              className="group cursor-pointer flex flex-col justify-between overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal p-6 hover:border-champagne/40 transition-colors"
            >
              <div>
                <div className="relative h-60 w-full overflow-hidden rounded-2xl mb-5">
                  <LazyImage
                    src={dest.image}
                    alt={dest.name}
                    className="h-full w-full object-cover"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-obsidian/80 px-3 py-1 text-[10px] uppercase tracking-wider text-champagne border border-champagne/20">
                    {dest.region}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-ivory group-hover:text-champagne transition-colors">
                  {dest.name}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-ivory/70 leading-relaxed line-clamp-3">
                  {dest.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-ivory/10 flex items-center justify-between text-xs text-champagne font-medium">
                <Link
                  to={`/travel/${dest.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="hover:underline"
                >
                  Open District Subpage →
                </Link>
                <Compass size={16} />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* Explore Nearby Filter Section */}
      <section className="container-lux py-20 border-t border-ivory/10">
        <div className="flex flex-col items-center text-center mb-12">
          <SectionHeading
            align="center"
            eyebrow="Nearby Attractions"
            title="Explore Nearby Places"
            subtitle="Discover top points of interest surrounding Hotel Golden Pagoda sanctuary."
          />

          {/* Nearby Categories */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {ATTRACTION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedNearbyCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition-all ${
                  selectedNearbyCategory === cat
                    ? 'bg-champagne text-obsidian font-semibold'
                    : 'bg-mist text-ivory/70 border border-ivory/10 hover:text-ivory'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNearby.map((place) => (
            <div
              key={place.id}
              className="flex flex-col justify-between rounded-2xl border border-ivory/10 bg-charcoal/60 p-5"
            >
              <div>
                <img
                  src={place.image}
                  alt={place.name}
                  className="h-44 w-full rounded-xl object-cover mb-4"
                />
                <span className="text-[10px] uppercase text-champagne font-medium">{place.category}</span>
                <h4 className="font-display text-xl text-ivory mt-0.5">{place.name}</h4>
                <div className="mt-2 flex items-center gap-3 text-xs text-ivory/60">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} className="text-champagne" /> {place.distance}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Car size={12} className="text-champagne" /> {place.travelTime}
                  </span>
                </div>
                <p className="mt-2 text-xs text-ivory/65 leading-relaxed">{place.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-ivory/10">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-champagne hover:underline"
                >
                  <Navigation size={13} /> Directions on Map
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Immersive Sikkim Journey Invitation */}
      <ImmersiveSection
        image="/assets/sikkim/north/gurudongmar-lake.jpg"
        alt="Gurudongmar Lake in North Sikkim"
        className="py-16 sm:py-20"
      >
        <div className="container-lux grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.35em] text-[#E5D5C3]">
              M.G. Marg Basecamp
            </span>
            <h2 className="font-display text-3xl sm:text-5xl leading-[1.08] text-[#FAF7F2]">
              Six Districts of Himalayan Wonder
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#FAF7F2]/85">
              From Gangtok’s monasteries and Tsomgo’s glacial waters to the alpine valleys of North Sikkim and heritage trails of the West — plan every excursion from our concierge desk.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              {import.meta.env.VITE_ENABLE_LIVE_CONDITIONS === 'true' && (
                <Button to="/live-conditions" variant="primary">
                  Live Travel Updates
                </Button>
              )}
              <Button
                to="/contact"
                variant="outline"
                className="border-[#FAF7F2]/50 text-[#FAF7F2] hover:bg-[#800020] hover:border-[#800020] hover:text-white"
              >
                Plan With Concierge
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'Gangtok & Pakyong', sub: 'East Sikkim · Monasteries & Alpine Lakes', to: '/travel/gangtok' },
              { name: 'Mangan', sub: 'North Sikkim · Gurudongmar & Yumthang', to: '/travel/mnagan' },
              { name: 'Gyalshing & Soreng', sub: 'West Sikkim · Pemayangtse & Khecheopalri', to: '/travel/geyzng' },
              { name: 'Namchi', sub: 'South Sikkim · Char Dham & Tea Gardens', to: '/travel/namchi' },
            ].map((region) => (
              <Link
                key={region.name}
                to={region.to}
                className="rounded-2xl border border-[#FAF7F2]/20 bg-[#FAF7F2]/10 p-5 backdrop-blur-md hover:border-[#E5D5C3]/55 hover:bg-[#FAF7F2]/15 transition-all"
              >
                <p className="font-display text-xl text-[#FAF7F2]">{region.name}</p>
                <p className="mt-1 text-xs text-[#FAF7F2]/75">{region.sub}</p>
              </Link>
            ))}
          </div>
        </div>
      </ImmersiveSection>

      {/* Sikkim Guidelines: Festivals, Transport, Documents, Smart Tips & FAQs */}
      <SikkimGuidelinesSection />

      {/* Smart Travel Planner Section */}
      <section className="container-lux pb-28 border-t border-ivory/10 pt-20">
        <AITravelPlanner />
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedModalPlace && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedModalPlace(null)}
              className="fixed inset-0 bg-obsidian/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-ivory/10 pb-3 mb-4">
                <span className="text-xs uppercase tracking-widest text-champagne font-medium">
                  {selectedModalPlace.region || selectedModalPlace.category}
                </span>
                <button
                  onClick={() => setSelectedModalPlace(null)}
                  className="rounded-full bg-mist p-1.5 text-ivory/70 hover:text-ivory"
                >
                  <X size={18} />
                </button>
              </div>

              <img
                src={selectedModalPlace.image}
                alt={selectedModalPlace.name}
                className="h-56 w-full rounded-2xl object-cover mb-4"
              />

              <h3 className="font-display text-3xl text-ivory">{selectedModalPlace.name}</h3>
              <p className="mt-3 text-xs sm:text-sm text-ivory/75 leading-relaxed">
                {selectedModalPlace.overview || selectedModalPlace.description}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
