import { useState, lazy, Suspense } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Star, ShieldCheck, HeartHandshake, MapPin, Award } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import Hero from '../components/sections/Hero'
import AboutHighlightsSection from '../components/sections/AboutHighlightsSection'
import SectionHeading from '../components/ui/SectionHeading'
import RoomCard from '../components/rooms/RoomCard'
import Button from '../components/ui/Button'
import { ROOMS } from '../data/rooms'
import { GUEST_REVIEWS, REVIEW_CATEGORIES } from '../data/reviews'
import { FAQ_ITEMS } from '../data/faq'
import { fadeUp, slideInLeft, slideInRight, staggerContainer, VIEWPORT_REPLAY } from '../animations/variants'
import { siteConfig } from '../config/siteConfig'

const PremiumAmenitiesSection = lazy(() => import('../components/sections/PremiumAmenitiesSection'))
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
    text: 'Set above the western valleys of Sikkim, with forest paths and mountain light at the door.',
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

export default function Home() {
  const [isRecommenderOpen, setIsRecommenderOpen] = useState(false)
  const [selectedWhyFeatureModal, setSelectedWhyFeatureModal] = useState(null)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const bookingModalContext = null

  const [reviewTab, setReviewTab] = useState('All')
  const [activeFaq, setActiveFaq] = useState(null)

  const featuredRooms = ROOMS.slice(0, 3)

  const filteredReviews =
    reviewTab === 'All'
      ? GUEST_REVIEWS
      : GUEST_REVIEWS.filter((r) => r.stayType.toLowerCase().includes(reviewTab.toLowerCase()))

  return (
    <PageTransition>
      <Helmet>
        <title>{`${siteConfig.name} — ${siteConfig.tagline}`}</title>
        <meta name="description" content={siteConfig.description} />
      </Helmet>

      {/* 1. Hero Section */}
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
      <section className="container-lux py-10 sm:py-14 border-t border-ivory/10">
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

      {/* 5. Why Stay With Us */}
      <section className="container-lux py-10 sm:py-14">
        <SectionHeading
          align="center"
          eyebrow="Excellence in Hospitality"
          title="Why Stay With Us"
          subtitle="Click any privilege card below to explore full details."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_REPLAY}
          variants={staggerContainer(0.16)}
          className="mt-10 sm:mt-14 grid grid-cols-1 gap-5 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WHY_STAY_FEATURES.map((item) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedWhyFeatureModal(item)}
                className="group cursor-pointer flex flex-col gap-3 rounded-2xl border border-ivory/10 bg-charcoal/60 p-6 sm:p-8 hover:border-champagne/40 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-obsidian text-champagne border border-champagne/20 transition-transform duration-300 group-hover:scale-110 group-hover:bg-champagne group-hover:text-obsidian">
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-xl text-ivory group-hover:text-champagne transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-ivory/60">{item.text}</p>
                <span className="mt-2 text-[11px] uppercase tracking-wider text-champagne font-medium group-hover:underline">
                  Explore Privilege →
                </span>
              </motion.div>
            )
          })}
        </motion.div>
      </section>

      {/* 8. What We Offer — Premium Amenities */}
      <Suspense fallback={null}>
        <PremiumAmenitiesSection />
      </Suspense>

      {/* 9. Climate */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_REPLAY}
        className="container-lux py-10 sm:py-14 border-t border-ivory/10 flex flex-col gap-10"
      >
        <Suspense fallback={null}>
          <WeatherDashboard />
        </Suspense>
      </motion.section>

      {/* 11. Guest Reviews with Filter Tabs */}
      <section className="container-lux py-10 sm:py-14 border-t border-ivory/10">
        <div className="flex flex-col items-center text-center mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full bg-champagne/10 border border-champagne/30 px-4 py-1.5 text-xs text-champagne font-semibold mb-3"
          >
            ★ 4.8 / 5 Overall Guest Rating
          </motion.div>
          <SectionHeading
            align="center"
            eyebrow="Guest Testimonials"
            title="Stories From Our Residents"
          />
          <p className="mt-3 text-[11px] uppercase tracking-wider text-champagne/80">
            Preview Content — Sample guest testimonials awaiting verified client reviews
          </p>

          <div className="mt-6 inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-2xl sm:rounded-full border border-ivory/10 bg-charcoal/80 p-2 sm:p-1.5">
            {REVIEW_CATEGORIES.map((cat) => {
              const isActive = reviewTab === cat
              return (
                <button
                  key={cat}
                  onClick={() => setReviewTab(cat)}
                  className={`relative rounded-full px-3 py-1.5 sm:px-4 text-[11px] sm:text-xs uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-champagne text-obsidian font-semibold'
                      : 'text-ivory/70 hover:text-ivory'
                  }`}
                >
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_REPLAY}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredReviews.map((rev) => (
              <motion.div
                key={rev.id}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col justify-between rounded-3xl border border-ivory/10 bg-charcoal/60 p-6 hover:border-champagne/40 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-1 text-champagne text-xs mb-3">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed text-ivory/80 italic">"{rev.quote}"</p>
                </div>

                <div className="mt-6 pt-4 border-t border-ivory/10 flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    loading="lazy"
                    decoding="async"
                    className="h-10 w-10 rounded-full object-cover border border-champagne/30"
                  />
                  <div>
                    <h3 className="font-display text-sm text-ivory">{rev.name}</h3>
                    <p className="text-[10px] text-ivory/75">{rev.origin}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 12. FAQ Accordion */}
      <section className="container-lux py-10 sm:py-14 border-t border-ivory/10">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            align="center"
            eyebrow="Frequently Asked Questions"
            title="Everything You Need to Know"
          />

          <motion.div
            variants={staggerContainer(0.14)}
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
                  className="rounded-2xl border border-ivory/10 bg-charcoal/60 overflow-hidden hover:border-champagne/30 transition-colors"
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
                        <div className="px-5 pb-5 text-xs text-ivory/70 leading-relaxed border-t border-ivory/5 pt-3">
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

      {/* 12b. Stories & Moments (Compact) */}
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
