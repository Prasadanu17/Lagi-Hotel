import { useState, useMemo } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import RoomCard from '../components/rooms/RoomCard'
import RoomRecommenderModal from '../components/rooms/RoomRecommenderModal'
import AccommodationsTariffSection from '../components/sections/AccommodationsTariffSection'
import { ROOMS } from '../data/rooms'
import { useRecentlyViewed } from '../context/RecentlyViewedContext'
import { staggerContainer, VIEWPORT_REPLAY } from '../animations/variants'

export default function Rooms() {
  const [isRecommenderOpen, setIsRecommenderOpen] = useState(false)
  const { recentlyViewed } = useRecentlyViewed()

  const recentlyViewedRooms = useMemo(() => {
    return recentlyViewed
      .map((slug) => ROOMS.find((r) => r.slug === slug))
      .filter(Boolean)
  }, [recentlyViewed])

  return (
    <PageTransition>
      <Helmet>
        <title>Rooms &amp; Accommodations — Hotel Golden Pagoda, M.G. Marg, Gangtok</title>
        <meta
          name="description"
          content="Explore our 3 room categories at Hotel Golden Pagoda on M.G. Marg, Gangtok — each with photo carousels, facilities, free Wi-Fi, and direct booking."
        />
      </Helmet>

      <section className="container-lux pb-14 pt-6">
        <div className="mb-10 flex flex-col items-center text-center">
          <SectionHeading
            align="center"
            eyebrow="Accommodations"
            title="3 Signature Room Categories"
            subtitle="Explore our 3 room categories — each with its own photo carousel, short description, direct booking prompt, and dedicated room details subpage."
          />

          {/* Top Action Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setIsRecommenderOpen(true)}
              className="flex items-center gap-2 rounded-full border border-champagne/40 bg-champagne/10 px-5 py-2 text-xs uppercase tracking-wider text-champagne hover:bg-champagne hover:text-obsidian transition-all shadow-md"
            >
              <Sparkles size={14} /> Find Your Perfect Room Quiz
            </button>
          </div>
        </div>

        {/* Showcase of 3 Room Categories */}
        <p className="mb-6 text-[11px] uppercase tracking-wider text-champagne/80">
          Preview Content — Sample room categories &amp; descriptions awaiting final client confirmation
        </p>
        <motion.div
          variants={staggerContainer(0.16)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_REPLAY}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {ROOMS.slice(0, 3).map((room) => (
            <RoomCard key={`showcase-${room.slug}`} room={room} />
          ))}
        </motion.div>
      </section>

      {/* Meal Plans, Accommodations, Full Tariff & Dining/Parking */}
      <AccommodationsTariffSection />

      {/* Recently Viewed Rooms */}
      {recentlyViewedRooms.length > 0 && (
        <section className="container-lux pb-28 border-t border-ivory/10 pt-16">
          <SectionHeading
            eyebrow="Your History"
            title="Recently Viewed Rooms"
            subtitle="Sanctuaries you recently explored. Keep planning your perfect stay."
          />
          <motion.div
            variants={staggerContainer(0.16)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {recentlyViewedRooms.slice(0, 3).map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </motion.div>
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
