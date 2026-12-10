import { useState, lazy, Suspense } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Star, ShieldCheck, HeartHandshake, MapPin, Award, Compass } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import Hero from '../components/sections/Hero'
import AboutHighlightsSection from '../components/sections/AboutHighlightsSection'
import SectionHeading from '../components/ui/SectionHeading'
import ImmersiveSection from '../components/ui/ImmersiveSection'
import RoomCard from '../components/rooms/RoomCard'
import Button from '../components/ui/Button'
import { ROOMS } from '../data/rooms'
import { GUEST_REVIEWS, REVIEW_CATEGORIES } from '../data/reviews'
import { FAQ_ITEMS } from '../data/faq'
import { fadeUp, slideInLeft, staggerContainer, VIEWPORT_REPLAY } from '../animations/variants'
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

      {/* 3. Welcome / Experience Sikkim — Immersive Photographic Composition */}
      <ImmersiveSection
        image="/assets/sikkim/east/tsomgo-lake.jpg"
        alt="Tsomgo Lake and Sikkim Himalayas"
        className="py-16 sm:py-24"
      >
        <div className="container-lux grid gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            variants={slideInLeft}
            className="lg:col-span-6 flex flex-col gap-5"
          >
            <span className="text-xs uppercase tracking-[0.35em] text-[#E5D5C3]">
              Sanctuary of Stillness
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.08] text-[#FAF7F2]">
              Sikkim — A Land Beyond the Ordinary
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#FAF7F2]/85 max-w-xl">
              Thoughtfully appointed rooms in the heart of M.G. Marg, Gangtok — pairing warm Himalayan hospitality with 24/7 room service, all-day dining, and our signature rooftop restaurant &amp; bar.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <Button
                to="/about"
                variant="outline"
                className="border-[#FAF7F2]/50 text-[#FAF7F2] hover:bg-[#800020] hover:border-[#800020] hover:text-white"
              >
                Our Story &amp; Heritage
              </Button>
              <button
                type="button"
                onClick={() => setIsRecommenderOpen(true)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#E5D5C3] hover:text-white hover:underline transition-colors"
              >
                <Sparkles size={14} /> Find Your Perfect Suite Quiz
              </button>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            variants={staggerContainer(0.12)}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {[
              { icon: MapPin, title: 'M.G. Marg Address', text: 'Step directly onto Gangtok’s iconic pedestrian boulevard.' },
              { icon: Compass, title: '6 Sikkim Districts', text: 'Guided access from Tsomgo Lake to North & West Sikkim.' },
              { icon: HeartHandshake, title: '24/7 Concierge', text: 'Permit support, airport transfers, and local travel desk.' },
              { icon: Award, title: 'Rooftop Dining', text: 'All-day dining and panoramic rooftop restaurant & bar.' },
            ].map((card) => {
              const CardIcon = card.icon
              return (
                <motion.div
                  key={card.title}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-[#FAF7F2]/20 bg-[#FAF7F2]/10 p-5 backdrop-blur-md transition-colors hover:border-[#E5D5C3]/50 hover:bg-[#FAF7F2]/15"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5D5C3]/30 bg-[#800020]/80 text-[#FAF7F2]">
                    <CardIcon size={18} />
                  </div>
                  <h3 className="font-display text-lg text-[#FAF7F2]">{card.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F2]/75">{card.text}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </ImmersiveSection>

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

      {/* 5. Why Stay With Us — Reference-Inspired Two-Column Immersive Composition */}
      <ImmersiveSection
        image="/assets/hotel/facade/IMG_6873.jpg"
        alt="Hotel Golden Pagoda Lobby & Interiors"
        className="py-16 sm:py-24"
      >
        <div className="container-lux grid gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <span className="text-xs uppercase tracking-[0.35em] text-[#E5D5C3]">
              Excellence in Hospitality
            </span>
            <h2 className="font-display text-3xl sm:text-5xl leading-[1.08] text-[#FAF7F2]">
              Why Stay With Us
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#FAF7F2]/85">
              Every stay at Hotel Golden Pagoda blends serene M.G. Marg convenience with unhurried Himalayan care. Click any privilege card to explore full details.
            </p>
            <div className="mt-2">
              <Button
                to="/about"
                variant="outline"
                className="border-[#FAF7F2]/50 text-[#FAF7F2] hover:bg-[#800020] hover:border-[#800020] hover:text-white"
              >
                Explore Our Story
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            variants={staggerContainer(0.14)}
            className="lg:col-span-7 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2"
          >
            {WHY_STAY_FEATURES.map((item) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedWhyFeatureModal(item)}
                  className="group cursor-pointer flex flex-col gap-3 rounded-2xl border border-[#FAF7F2]/20 bg-[#FAF7F2]/10 p-6 backdrop-blur-md hover:border-[#E5D5C3]/55 hover:bg-[#FAF7F2]/15 transition-all"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#800020] text-white border border-[#FAF7F2]/20 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={21} />
                  </div>
                  <h3 className="font-display text-xl text-[#FAF7F2] group-hover:text-[#E5D5C3] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#FAF7F2]/75">{item.text}</p>
                  <span className="mt-1 text-[11px] uppercase tracking-wider text-[#E5D5C3] font-medium group-hover:underline">
                    Explore Privilege →
                  </span>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </ImmersiveSection>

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

      {/* 11. Guest Reviews — Immersive Photographic Backdrop */}
      <ImmersiveSection
        image="/assets/hotel/king-large/IMG_4827.jpg"
        alt="Hotel Golden Pagoda Room Interior"
        overlayClassName="bg-[#1E1412]/82"
        className="py-16 sm:py-24"
      >
        <div className="container-lux">
          <div className="flex flex-col items-center text-center mb-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2]/10 border border-[#E5D5C3]/35 px-4 py-1.5 text-xs text-[#E5D5C3] font-semibold mb-3"
            >
              ★ 4.8 / 5 Overall Guest Rating
            </motion.div>
            <span className="text-xs uppercase tracking-[0.35em] text-[#E5D5C3]">
              Guest Testimonials
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#FAF7F2]">
              Stories From Our Residents
            </h2>
            <p className="mt-3 text-[11px] uppercase tracking-wider text-[#E5D5C3]/85">
              Preview Content — Sample guest testimonials awaiting verified client reviews
            </p>

            <div className="mt-6 inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-2xl sm:rounded-full border border-[#FAF7F2]/20 bg-[#1E1412]/60 p-2 sm:p-1.5 backdrop-blur-md">
              {REVIEW_CATEGORIES.map((cat) => {
                const isActive = reviewTab === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setReviewTab(cat)}
                    className={`relative rounded-full px-3 py-1.5 sm:px-4 text-[11px] sm:text-xs uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-[#800020] text-white font-semibold'
                        : 'text-[#FAF7F2]/80 hover:text-white'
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
                  className="flex flex-col justify-between rounded-3xl border border-[#FAF7F2]/20 bg-[#FAF7F2]/10 p-6 backdrop-blur-md hover:border-[#E5D5C3]/50 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-1 text-[#E5D5C3] text-xs mb-3">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} size={14} className="fill-current" />
                      ))}
                    </div>
                    <p className="text-xs leading-relaxed text-[#FAF7F2]/85 italic">"{rev.quote}"</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#FAF7F2]/15 flex items-center gap-3">
                    <img
                      src={rev.avatar}
                      alt={rev.name}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-10 rounded-full object-cover border border-[#E5D5C3]/40"
                    />
                    <div>
                      <h3 className="font-display text-sm text-[#FAF7F2]">{rev.name}</h3>
                      <p className="text-[10px] text-[#FAF7F2]/70">{rev.origin}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </ImmersiveSection>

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
