import { useState, useEffect, lazy, Suspense } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  Star,
  ShieldCheck,
  HeartHandshake,
  MapPin,
  Award,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ConciergeBell,
  UtensilsCrossed,
  Wine,
  Wifi,
  Car,
} from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import Hero from '../components/sections/Hero'
import AboutHighlightsSection from '../components/sections/AboutHighlightsSection'
import SectionHeading from '../components/ui/SectionHeading'
import LazyImage from '../components/ui/LazyImage'
import RoomCard from '../components/rooms/RoomCard'
import Button from '../components/ui/Button'
import { ROOMS } from '../data/rooms'
import { GUEST_REVIEWS, REVIEW_CATEGORIES } from '../data/reviews'
import { FAQ_ITEMS } from '../data/faq'
import { fadeUp, slideInLeft, slideInRight, imageReveal, staggerContainer, VIEWPORT_REPLAY } from '../animations/variants'
import { siteConfig } from '../config/siteConfig'

const WeatherDashboard = lazy(() => import('../components/common/WeatherDashboard'))
const StoriesMomentsSection = lazy(() => import('../components/sections/StoriesMomentsSection'))
const RoomRecommenderModal = lazy(() => import('../components/rooms/RoomRecommenderModal'))
const WhyStayWithUsModal = lazy(() => import('../components/common/WhyStayWithUsModal'))
const BookingFormModal = lazy(() => import('../components/booking/BookingFormModal'))

const WHY_STAY_FEATURES = [
  {
    id: 'location',
    icon: MapPin,
    title: 'A Quiet Himalayan Base',
    text: 'Set along M.G. Marg in Gangtok, with mountain light and effortless regional access at the door.',
    extendedText: 'Hotel Golden Pagoda is a calm base on M.G. Marg for discovering Gangtok and all of Sikkim, positioned close to forest trails, monastery towns, and scenic Himalayan routes.',
  },
  {
    id: 'butler',
    icon: HeartHandshake,
    title: 'Thoughtful Mountain Hospitality',
    text: 'Attentive, discreet service shaped around unhurried days and meaningful discovery.',
    extendedText: 'Our hospitality team helps shape thoughtful days across Sikkim, from local food and monastery visits to scenic drives and quiet walks through the hills.',
  },
  {
    id: 'dining',
    icon: Award,
    title: 'Himalayan Table',
    text: 'Seasonal ingredients, Sikkimese flavours, and warm meals made for cool mountain evenings.',
    extendedText: 'Our kitchen brings together seasonal produce, local grains, mountain herbs, and familiar Sikkimese flavours in a relaxed dining experience.',
  },
  {
    id: 'security',
    icon: ShieldCheck,
    title: 'Room To Breathe',
    text: 'A considered retreat where quiet, comfort, and clean mountain air set the pace.',
    extendedText: 'Settle into a restorative retreat with considered comforts, reliable connectivity, and space to slow down between Sikkim adventures.',
  },
]

const HOME_AMENITIES = [
  {
    id: 'room-service',
    category: 'Service',
    name: '24/7 Room Service',
    description: 'Attentive in-room dining and personal housekeeping delivered around the clock.',
    icon: ConciergeBell,
  },
  {
    id: 'all-day-dining',
    category: 'Dining',
    name: 'All-Day Dining',
    description: 'Freshly prepared Himalayan, Bengali, and continental classics from breakfast to dinner.',
    icon: UtensilsCrossed,
  },
  {
    id: 'rooftop-bar',
    category: 'Dining',
    name: 'Rooftop Restaurant & Bar',
    description: 'Dine above the lights of M.G. Marg with panoramic views and warm evening ambiance.',
    icon: Wine,
  },
  {
    id: 'free-wifi',
    category: 'Connectivity',
    name: 'Free High-Speed Wi-Fi',
    description: 'Complimentary fiber-grade wireless internet across all rooms and lounges.',
    icon: Wifi,
  },
  {
    id: 'guest-parking',
    category: 'Connectivity',
    name: 'In-House Parking & Travel Desk',
    description: 'Dedicated guest parking and concierge assistance for Sikkim permits and transfers.',
    icon: Car,
  },
  {
    id: 'power-safety',
    category: 'Service',
    name: '24/7 Security & Power Backup',
    description: 'Round-the-clock CCTV surveillance, uninterrupted power backup, and central safety.',
    icon: ShieldCheck,
  },
]

const AMENITY_FILTERS = ['All', 'Dining', 'Service', 'Connectivity']

export default function Home() {
  const [isRecommenderOpen, setIsRecommenderOpen] = useState(false)
  const [selectedWhyFeatureModal, setSelectedWhyFeatureModal] = useState(null)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const bookingModalContext = null

  const [amenityTab, setAmenityTab] = useState('All')
  const [reviewTab, setReviewTab] = useState('All')
  const [activeReviewIdx, setActiveReviewIdx] = useState(0)
  const [reviewsPaused, setReviewsPaused] = useState(false)
  const [activeFaq, setActiveFaq] = useState(null)

  const featuredRooms = ROOMS.slice(0, 3)

  const visibleAmenities =
    amenityTab === 'All'
      ? HOME_AMENITIES
      : HOME_AMENITIES.filter((a) => a.category === amenityTab)

  const filteredReviews =
    reviewTab === 'All'
      ? GUEST_REVIEWS
      : GUEST_REVIEWS.filter((r) => r.stayType.toLowerCase().includes(reviewTab.toLowerCase()))

  useEffect(() => {
    setActiveReviewIdx(0)
  }, [reviewTab])

  useEffect(() => {
    if (reviewsPaused || filteredReviews.length <= 1) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const timer = setInterval(() => {
      setActiveReviewIdx((prev) => (prev + 1) % filteredReviews.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [reviewsPaused, filteredReviews.length])

  return (
    <PageTransition>
      <Helmet>
        <title>{`${siteConfig.name} — ${siteConfig.tagline}`}</title>
        <meta name="description" content={siteConfig.description} />
      </Helmet>

      {/* 1. Hero Carousel & Foreground Booking Bar */}
      <Hero />

      {/* 2. About Hotel Golden Pagoda — Sticky Single-Image Scroll Carousel */}
      <AboutHighlightsSection />

      {/* 3. Welcome / About Sanctuary */}
      <section className="container-lux py-10 sm:py-14 overflow-x-clip">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            variants={slideInLeft}
          >
            <SectionHeading
              eyebrow="Sanctuary of Stillness"
              title="Sikkim — A Land Beyond the Ordinary"
              subtitle="A considered Himalayan retreat shaped by forest light, generous stillness, and the mountain roads that lead deeper into Sikkim."
            />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            variants={slideInRight}
            className="flex flex-col gap-6"
          >
            <p className="text-sm leading-relaxed text-ivory/70 sm:text-base">
              Thoughtfully appointed rooms in the heart of M.G. Marg, Gangtok — pairing warm Himalayan hospitality with 24/7 room service, all-day dining, and our signature rooftop restaurant &amp; bar.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Button to="/about" variant="outline">
                Our Story & Heritage
              </Button>
              <button
                onClick={() => setIsRecommenderOpen(true)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-champagne hover:underline"
              >
                <Sparkles size={14} /> Find Your Perfect Suite Quiz
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Featured Rooms */}
      <section className="container-lux py-10 sm:py-14 border-t border-ivory/10 perf-offscreen">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_REPLAY}
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12"
        >
          <SectionHeading
            eyebrow="Accommodations"
            title="Featured Rooms & Suites"
            subtitle="Discover hand-finished sanctuaries designed for restorative rest."
          />
          <Button to="/rooms" variant="outline" className="shrink-0">
            View All Rooms
          </Button>
        </motion.div>

        <p className="mb-6 text-[11px] uppercase tracking-wider text-champagne/80">
          Preview Content — Sample room categories &amp; descriptions awaiting final client confirmation
        </p>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_REPLAY}
          variants={staggerContainer(0.16)}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {featuredRooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </motion.div>
      </section>

      {/* 5. Why Stay With Us — Layered Editorial Panels + Tall Hotel Photography */}
      <section className="bg-[#F5EBDD]/65 border-y border-[#DDD0C2] py-16 sm:py-24 perf-offscreen">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Tall Photograph with Overlapping Ivory Plaque */}
          <motion.div
            variants={imageReveal}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-[#DDD0C2] shadow-lg">
              <LazyImage
                src="/assets/hotel/king-large/IMG_4827.jpg"
                srcSet="/assets/hotel/king-large/IMG_4827-640w.webp 640w, /assets/hotel/king-large/IMG_4827.webp 1440w"
                sizes="(min-width: 1024px) 42vw, 100vw"
                alt="Warm interior hospitality at Hotel Golden Pagoda"
                className="h-full w-full"
                imgClassName="transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 max-w-xs rounded-2xl border border-[#DDD0C2] bg-[#FAF7F2] p-5 shadow-md">
              <p className="text-[10px] uppercase tracking-[0.25em] text-champagne font-semibold">
                M.G. Marg · Gangtok
              </p>
              <p className="mt-1 font-display text-lg text-ivory">
                Quiet comfort steps from Gangtok’s heart.
              </p>
            </div>
          </motion.div>

          {/* Architectural Privilege List */}
          <div className="lg:col-span-7 lg:pl-4">
            <SectionHeading
              eyebrow="Excellence in Hospitality"
              title="Why Stay With Us"
              subtitle="Click any privilege below to read more about our Gangtok hospitality."
            />

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT_REPLAY}
              variants={staggerContainer(0.12)}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8"
            >
              {WHY_STAY_FEATURES.map((item) => {
                const Icon = item.icon
                return (
                  <motion.button
                    type="button"
                    key={item.id}
                    variants={fadeUp}
                    onClick={() => setSelectedWhyFeatureModal(item)}
                    className="group text-left flex flex-col gap-2.5 border-t border-[#DDD0C2] pt-5 hover:border-champagne transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/30 bg-[#FAF7F2] text-champagne group-hover:bg-champagne group-hover:text-white transition-colors">
                        <Icon size={18} />
                      </span>
                      <h3 className="font-display text-xl text-ivory group-hover:text-champagne transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-ivory/75">{item.text}</p>
                    <span className="text-[11px] uppercase tracking-wider text-champagne font-medium group-hover:underline">
                      Explore Privilege →
                    </span>
                  </motion.button>
                )
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Premium Amenities — Image-Led Editorial Presentation */}
      <section className="container-lux py-16 sm:py-24 perf-offscreen">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="What We Offer"
            title="Premium Amenities"
            subtitle="Thoughtfully curated spaces and discreet round-the-clock services on M.G. Marg."
          />

          <div className="inline-flex max-w-full flex-wrap gap-1.5 rounded-full border border-[#DDD0C2] bg-[#F5EBDD]/70 p-1.5 self-start lg:self-end">
            {AMENITY_FILTERS.map((tab) => {
              const isActive = amenityTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setAmenityTab(tab)}
                  className={`rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'bg-[#800020] text-white font-semibold'
                      : 'text-ivory/75 hover:text-champagne'
                  }`}
                >
                  {tab}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Feature Photo */}
          <motion.div
            variants={imageReveal}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            className="lg:col-span-5"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-[#DDD0C2]">
              <LazyImage
                src="/assets/hotel/facade/IMG_6894.jpg"
                alt="Common dining and lounge spaces at Hotel Golden Pagoda"
                className="h-full w-full"
                imgClassName="transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 px-1">
              <span className="text-xs text-ivory/70">
                All-Day Dining, Rooftop Bar &amp; 24/7 Concierge
              </span>
              <Link
                to="/facilities"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-champagne font-medium hover:underline shrink-0"
              >
                Explore Facilities <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>

          {/* Clean Borderless Typographic Amenity List */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            variants={staggerContainer(0.08)}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6"
          >
            {visibleAmenities.map((item) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  className="flex items-start gap-3.5 pb-5 border-b border-[#DDD0C2]"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5EBDD] text-champagne">
                    <Icon size={17} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-ivory">{item.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ivory/70">{item.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* 7. Climate Snapshot */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_REPLAY}
        className="container-lux py-10 sm:py-14 border-t border-ivory/10 flex flex-col gap-10 perf-offscreen"
      >
        <Suspense fallback={null}>
          <WeatherDashboard />
        </Suspense>
      </motion.section>

      {/* 8. Guest Testimonials — Compact Deep Burgundy Editorial Quote Split */}
      <section
        className="bg-[#5C1025] text-[#FAF7F2] py-12 sm:py-14 perf-offscreen"
        onMouseEnter={() => setReviewsPaused(true)}
        onMouseLeave={() => setReviewsPaused(false)}
      >
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Compact Heading, Rating & Filter Pills */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#E5D5C3]/35 bg-[#FAF7F2]/10 px-3 py-1 text-[11px] text-[#E5D5C3] font-semibold">
              ★ 4.8 / 5 Overall Guest Rating
            </div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5D5C3]/85">
              Guest Testimonials
            </span>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight text-[#FAF7F2]">
              Stories From Our Residents
            </h2>
            <p className="text-[10px] uppercase tracking-wider text-[#E5D5C3]/75">
              Preview Content — Sample testimonials awaiting client confirmation
            </p>

            <div className="mt-2 flex flex-wrap gap-1.5">
              {REVIEW_CATEGORIES.map((cat) => {
                const isActive = reviewTab === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setReviewTab(cat)}
                    className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-[#FAF7F2] text-[#5C1025] font-semibold'
                        : 'border border-[#FAF7F2]/25 text-[#FAF7F2]/80 hover:border-[#E5D5C3] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right: Borderless Live Editorial Quote */}
          <div className="lg:col-span-7 lg:border-l lg:border-[#FAF7F2]/20 lg:pl-10">
            {filteredReviews[activeReviewIdx] && (
              <div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={filteredReviews[activeReviewIdx].id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex items-center gap-1 text-[#E5D5C3] mb-3">
                      {[...Array(filteredReviews[activeReviewIdx].rating)].map((_, i) => (
                        <Star key={i} size={13} className="fill-current" />
                      ))}
                    </div>
                    <p className="font-serif text-lg sm:text-2xl leading-relaxed text-[#FAF7F2] italic">
                      &ldquo;{filteredReviews[activeReviewIdx].quote}&rdquo;
                    </p>
                    <div className="mt-5 flex items-center gap-3">
                      <img
                        src={filteredReviews[activeReviewIdx].avatar}
                        alt={filteredReviews[activeReviewIdx].name}
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-10 rounded-full object-cover border border-[#E5D5C3]/50"
                      />
                      <div>
                        <h3 className="font-display text-sm text-[#FAF7F2]">
                          {filteredReviews[activeReviewIdx].name}
                        </h3>
                        <p className="text-[11px] text-[#E5D5C3]/80">
                          {filteredReviews[activeReviewIdx].origin}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {filteredReviews.length > 1 && (
                  <div className="mt-6 pt-4 border-t border-[#FAF7F2]/15 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-0.5">
                      {filteredReviews.map((rev, idx) => (
                        <button
                          key={rev.id}
                          type="button"
                          aria-label={`View story by ${rev.name}`}
                          onClick={() => setActiveReviewIdx(idx)}
                          className="flex h-6 min-w-[24px] items-center justify-center px-1"
                        >
                          <span
                            className={`block h-1.5 rounded-full transition-all duration-300 ${
                              idx === activeReviewIdx
                                ? 'w-7 bg-[#E5D5C3]'
                                : 'w-1.5 bg-[#FAF7F2]/30 hover:bg-[#FAF7F2]/60'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous guest story"
                        onClick={() =>
                          setActiveReviewIdx(
                            (prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FAF7F2]/25 text-[#FAF7F2]/80 hover:border-[#E5D5C3] hover:text-white transition-colors"
                      >
                        <ChevronLeft size={14} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next guest story"
                        onClick={() =>
                          setActiveReviewIdx((prev) => (prev + 1) % filteredReviews.length)
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FAF7F2]/25 text-[#FAF7F2]/80 hover:border-[#E5D5C3] hover:text-white transition-colors"
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 9. FAQ Accordion */}
      <section className="container-lux py-16 sm:py-20 perf-offscreen">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            align="center"
            eyebrow="Frequently Asked Questions"
            title="Everything You Need to Know"
          />

          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            className="mt-12 flex flex-col gap-3"
          >
            {FAQ_ITEMS.slice(0, 5).map((faq) => {
              const isOpen = activeFaq === faq.id
              return (
                <motion.div
                  key={faq.id}
                  variants={fadeUp}
                  className="rounded-2xl border border-[#DDD0C2] bg-[#FAF7F2] overflow-hidden hover:border-champagne/40 transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between p-5 text-left text-sm font-medium text-ivory hover:text-champagne transition-colors"
                  >
                    <span>{faq.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-champagne font-bold text-lg"
                    >
                      {isOpen ? '−' : '+'}
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-xs text-ivory/75 leading-relaxed border-t border-[#DDD0C2]/70 pt-3">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* 10. Stories & Moments (Slow Unique-Image Strip) */}
      <Suspense fallback={null}>
        <StoriesMomentsSection />
      </Suspense>

      {/* Modals */}
      <Suspense fallback={null}>
        <RoomRecommenderModal
          isOpen={isRecommenderOpen}
          onClose={() => setIsRecommenderOpen(false)}
        />

        <WhyStayWithUsModal
          isOpen={!!selectedWhyFeatureModal}
          onClose={() => setSelectedWhyFeatureModal(null)}
          feature={selectedWhyFeatureModal}
        />

        <BookingFormModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          selectedRoom={bookingModalContext}
        />
      </Suspense>
    </PageTransition>
  )
}
