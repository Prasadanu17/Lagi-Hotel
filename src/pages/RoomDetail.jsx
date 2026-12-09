import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Heart, Scale, Check, Maximize, Users, ShieldCheck, Eye, ArrowLeft, Star, Calendar } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import LazyImage from '../components/ui/LazyImage'
import LightboxModal from '../components/common/LightboxModal'
import VirtualTourViewer from '../components/rooms/VirtualTourViewer'
import BookingFormModal from '../components/booking/BookingFormModal'
import RoomCard from '../components/rooms/RoomCard'
import { ROOMS } from '../data/rooms'
import { GUEST_REVIEWS } from '../data/reviews'
import { useWishlist } from '../context/WishlistContext'
import { useCompare } from '../context/CompareContext'
import { useRecentlyViewed } from '../context/RecentlyViewedContext'
import { fadeUp } from '../animations/variants'

export default function RoomDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const room = ROOMS.find((r) => r.slug === slug) || ROOMS[0]

  const [activeTab, setActiveTab] = useState('overview') // overview, virtual-tour, reviews, policies
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  const { toggleWishlist, isWishlisted } = useWishlist()
  const { toggleCompare, isCompared } = useCompare()
  const { addRecentlyViewed } = useRecentlyViewed()

  const saved = isWishlisted(room.slug)
  const compared = isCompared(room.slug)

  useEffect(() => {
    if (room?.slug) {
      addRecentlyViewed(room.slug)
    }
  }, [room?.slug])

  const openLightbox = (index) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  const similarRooms = ROOMS.filter((r) => r.slug !== room.slug).slice(0, 2)

  return (
    <PageTransition>
      <Helmet>
        <title>{room.name} — Hotel Golden Pagoda Luxury Sanctuary</title>
        <meta name="description" content={room.description} />
      </Helmet>

      {/* Top Banner & Gallery */}
      <section className="container-lux pb-12 pt-4">
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-champagne hover:underline"
          >
            <ArrowLeft size={16} /> Back to All Accommodations
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleCompare(room.slug, room.name)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs uppercase tracking-wider transition-all ${
                compared ? 'bg-champagne text-obsidian font-semibold' : 'border border-ivory/15 bg-mist text-ivory'
              }`}
            >
              <Scale size={14} /> {compared ? 'Compared' : 'Compare'}
            </button>
            <button
              onClick={() => toggleWishlist(room.slug, room.name)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs uppercase tracking-wider transition-all ${
                saved ? 'bg-rose-600 text-white font-semibold' : 'border border-ivory/15 bg-mist text-ivory'
              }`}
            >
              <Heart size={14} className={saved ? 'fill-current' : ''} /> {saved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            onClick={() => openLightbox(0)}
            className="md:col-span-2 relative h-80 sm:h-[450px] overflow-hidden rounded-3xl cursor-pointer group"
          >
            <LazyImage
              src={room.gallery[0] || room.image}
              alt={room.name}
              className="h-full w-full object-cover"
              imgClassName="transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-full bg-obsidian/80 backdrop-blur-md px-3.5 py-1.5 text-xs text-ivory">
              Click to Expand Gallery ({room.gallery.length} Photos)
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {room.gallery.slice(1, 3).map((img, idx) => (
              <div
                key={idx}
                onClick={() => openLightbox(idx + 1)}
                className="relative h-40 sm:h-[217px] overflow-hidden rounded-3xl cursor-pointer group"
              >
                <LazyImage
                  src={img}
                  alt={`${room.name} gallery ${idx + 2}`}
                  className="h-full w-full object-cover"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Details & Booking Panel */}
      <section className="container-lux pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Main Column */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-champagne/10 border border-champagne/30 px-3 py-1 text-xs text-champagne uppercase font-medium">
                  {room.type} Suite
                </span>
                {room.breakfast && (
                  <span className="rounded-full bg-emerald-950/60 border border-emerald-500/20 px-3 py-1 text-xs text-emerald-400">
                    Complimentary Breakfast Included
                  </span>
                )}
              </div>

              <h1 className="mt-3 text-4xl sm:text-5xl font-display text-ivory">{room.name}</h1>

              {/* Specs Pills */}
              <div className="mt-6 flex flex-wrap gap-4 border-y border-ivory/10 py-4 text-xs text-ivory/80">
                <span className="flex items-center gap-1.5">
                  <Maximize size={16} className="text-champagne" /> {room.size} Space
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={16} className="text-champagne" /> Up to {room.occupancy}
                </span>
                <span className="flex items-center gap-1.5">
                  <Star size={16} className="text-champagne fill-current" /> {room.rating} Rating ({room.reviewsCount} reviews)
                </span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-ivory/10 gap-6">
              {[
                { id: 'overview', label: 'Overview & Amenities' },
                { id: 'virtual-tour', label: '360° Virtual Tour' },
                { id: 'policies', label: 'Policies & Services' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 text-xs uppercase tracking-wider font-medium transition-all ${
                    activeTab === tab.id
                      ? 'border-b-2 border-champagne text-champagne'
                      : 'text-ivory/60 hover:text-ivory'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab 1: Overview */}
            {activeTab === 'overview' && (
              <div className="flex flex-col gap-8">
                <div>
                  <h3 className="font-display text-2xl text-ivory mb-3">About This Sanctuary</h3>
                  <p className="text-sm sm:text-base leading-relaxed text-ivory/75">
                    {room.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-2xl text-ivory mb-4">Included Amenities & Services</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {room.amenities.map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2.5 rounded-xl border border-ivory/10 bg-charcoal/60 p-3 text-xs text-ivory"
                      >
                        <Check size={16} className="text-champagne shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Virtual Tour */}
            {activeTab === 'virtual-tour' && (
              <VirtualTourViewer
                tourImage={room.virtualTourImage || room.image}
                roomName={room.name}
              />
            )}

            {/* Tab 3: Policies */}
            {activeTab === 'policies' && (
              <div className="flex flex-col gap-4 rounded-3xl border border-ivory/10 bg-charcoal/60 p-6">
                <h3 className="font-display text-xl text-ivory mb-2">Reservation & Hotel Policies</h3>
                {room.policies.map((pol, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-ivory/80">
                    <ShieldCheck size={16} className="text-champagne shrink-0" />
                    <span>{pol}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sticky Booking Panel Desktop */}
          <aside className="sticky top-28 rounded-3xl border border-champagne/30 bg-charcoal p-6 shadow-2xl backdrop-blur-xl">
            <span className="text-[10px] uppercase tracking-widest text-champagne">Direct Reservation</span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-4xl text-champagne">{room.price}</span>
              <span className="text-xs text-ivory/50">/ night</span>
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-xs text-ivory">
              <div className="flex justify-between py-1 border-b border-ivory/5">
                <span className="text-ivory/60">Selected Suite</span>
                <span className="font-medium">{room.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-ivory/5">
                <span className="text-ivory/60">Occupancy</span>
                <span className="font-medium">{room.occupancy}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-ivory/5">
                <span className="text-ivory/60">Cancellation</span>
                <span className="text-emerald-400 font-medium">Free up to 48 hours</span>
              </div>
            </div>

            <button
              onClick={() => setIsBookingOpen(true)}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-champagne via-champagne-light to-champagne py-3.5 text-xs uppercase tracking-widest font-semibold text-obsidian shadow-lg shadow-champagne/20 hover:shadow-champagne/40 transition-all"
            >
              <Calendar size={16} /> Check Dates & Reserve
            </button>
          </aside>
        </div>

        {/* Similar Accommodations */}
        <div className="mt-24 pt-16 border-t border-ivory/10">
          <SectionHeading
            eyebrow="Similar Sanctuaries"
            title="You Might Also Enjoy"
            subtitle="Explore complementary suite options for your stay."
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {similarRooms.map((r) => (
              <RoomCard key={r.slug} room={r} />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox & Booking Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={room.gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : room.gallery.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < room.gallery.length - 1 ? prev + 1 : 0))}
      />

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedRoom={room}
      />
    </PageTransition>
  )
}
