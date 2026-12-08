import { useState, useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Star, ShieldCheck, HeartHandshake, MapPin, Award, Check } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import Hero from '../components/sections/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import RoomCard from '../components/rooms/RoomCard'
import ExperiencesNearbySection from '../components/sections/ExperiencesNearbySection'
import PremiumAmenitiesSection from '../components/sections/PremiumAmenitiesSection'
import FarmAndWorkSection from '../components/sections/FarmAndWorkSection'
import StoriesMomentsSection from '../components/sections/StoriesMomentsSection'
import WeatherDashboard from '../components/common/WeatherDashboard'
import LazyImage from '../components/ui/LazyImage'
import Button from '../components/ui/Button'
import RoomRecommenderModal from '../components/rooms/RoomRecommenderModal'
import OffersModal from '../components/common/OffersModal'
import WhyStayWithUsModal from '../components/common/WhyStayWithUsModal'
import BookingFormModal from '../components/booking/BookingFormModal'
import { ROOMS } from '../data/rooms'
import { OFFERS } from '../data/offers'
import { DINING_VENUES, MENU_ITEMS } from '../data/dining'
import { GUEST_REVIEWS, REVIEW_CATEGORIES } from '../data/reviews'
import { FAQ_ITEMS } from '../data/faq'
import { fadeUp, staggerContainer } from '../animations/variants'
import { siteConfig } from '../config/siteConfig'

const WHY_STAY_FEATURES = [
  {
    id: 'location',
    icon: MapPin,
    title: 'A Quiet Himalayan Base',
    text: 'Set above the western valleys of Sikkim, with forest paths and mountain light at the door.',
    extendedText: 'Lagi Hotel is a calm base for discovering Sikkim, positioned close to forest trails, monastery towns, and the winding roads that lead deeper into the Himalayas.',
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

const NEARBY_EXPERIENCES = [
  {
    heading: 'Follow the road into the hills',
    caption: 'SCENIC MOUNTAIN ROUTES',
    text: 'Wind through forested ridges, village paths, and high valleys where every turn reveals another shape of Sikkim.',
    button: 'Plan your route',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Meet Sikkim at its quietest',
    caption: 'FOREST AND VILLAGE WALKS',
    text: 'Take the slower path through rhododendron forest, terraced villages, and viewpoints known best by the people who live here.',
    button: 'Discover local walks',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Pause at a monastery bell',
    caption: 'SPIRITUAL LANDMARKS',
    text: 'Let the day widen around hilltop monasteries, prayer flags, and the stillness of a valley held in cloud.',
    button: 'Explore monasteries',
    image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Let the clouds choose the pace',
    caption: 'HIGH-ALTITUDE DAYS',
    text: 'Build in room for weather, wonder, and the unexpected views that make a Himalayan journey feel personal.',
    button: 'Build an itinerary',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Go beyond the viewpoint',
    caption: 'THE SIKKIM EDIT',
    text: 'Trade the checklist for a day that stays with you: a warm kitchen, a forest trail, a village story, a mountain suddenly lit.',
    button: 'Explore Sikkim',
    image: 'https://images.unsplash.com/photo-1508873699372-7ae6d8a4e071?q=80&w=1400&auto=format&fit=crop',
  },
]

export default function Home() {
  const [isRecommenderOpen, setIsRecommenderOpen] = useState(false)
  const [selectedOfferModal, setSelectedOfferModal] = useState(null)
  const [selectedWhyFeatureModal, setSelectedWhyFeatureModal] = useState(null)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [bookingModalContext, setBookingModalContext] = useState(null)

  const [diningTab, setDiningTab] = useState('Breakfast')
  const [reviewTab, setReviewTab] = useState('All')
  const [activeFaq, setActiveFaq] = useState(null)

  const [activeIndex, setActiveIndex] = useState(0)
  const activeItem = NEARBY_EXPERIENCES[activeIndex]
  const sectionRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry = null
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry
            }
          }
        })

        if (bestEntry) {
          const index = Number(bestEntry.target.dataset.index)
          setActiveIndex((current) => (current === index ? current : index))
        }
      },
      {
        rootMargin: '-30% 0px -40% 0px',
        threshold: [0.3, 0.5, 0.7],
      }
    )

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const featuredRooms = ROOMS.slice(0, 3)

  const filteredDiningMenu = MENU_ITEMS.filter((m) => m.category === diningTab)

  const filteredReviews =
    reviewTab === 'All'
      ? GUEST_REVIEWS
      : GUEST_REVIEWS.filter((r) => r.stayType.toLowerCase().includes(reviewTab.toLowerCase()))

  const handleBookOffer = (offer) => {
    setBookingModalContext({ name: `Package: ${offer.title}` })
    setIsBookingModalOpen(true)
  }

  return (
    <PageTransition>
      <Helmet>
        <title>{siteConfig.name} — {siteConfig.tagline}</title>
        <meta name="description" content={siteConfig.description} />
      </Helmet>

      {/* 1. Hero Section */}
      <Hero />
      
     
        {/* 8. Experiences Nearby */}
      <section className="container-lux border-t border-ivory/10 py-10 sm:py-14">
        <div className="grid min-w-0 grid-cols-12 gap-3 sm:gap-12">
          <div className="col-span-5 min-w-0 pr-0 lg:col-span-6 lg:pr-24 lg:pl-20">
            <div className="relative sticky top-20 md:top-36">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-lg"
                >
                  <p className="text-[7px] sm:text-[10px] md:text-[12px] font-bold tracking-[0.18em] sm:tracking-[0.25em] uppercase text-champagne mb-1 sm:mb-2">
                    EXPERIENCES NEARBY
                  </p>
                  <h2 className="mt-1 sm:mt-2 md:mt-4 text-[19px] sm:text-[28px] md:text-[40px] lg:text-[48px] leading-[1.05] sm:leading-[1.1] tracking-[-0.02em] font-display text-ivory whitespace-pre-line">
                    {activeItem.heading}
                  </h2>
                  <p className="mt-2 sm:mt-3 md:mt-5 text-[9px] sm:text-[14px] md:text-[20px] uppercase tracking-[0.02em] sm:tracking-wide font-medium text-champagne-light">
                    {activeItem.caption}
                  </p>
                  <p className="mt-2 sm:mt-4 md:mt-6 text-[9px] sm:text-[14px] md:text-[16px] leading-[1.45] sm:leading-[1.6] text-ivory/80">
                    {activeItem.text}
                  </p>
                  <Button
                    to="/travel"
                    variant="outline"
                    className="mt-5 px-3 py-2 text-[9px] md:mt-14 md:px-8 md:py-3.5 md:text-sm inline-flex items-center gap-2 md:gap-5"
                  >
                    <span>{activeItem.button}</span>
                  </Button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="col-span-7 min-w-0 lg:col-span-6">
            <div className="space-y-8 sm:space-y-20 lg:space-y-28">
              {NEARBY_EXPERIENCES.map((item, index) => (
                <motion.section
                  key={item.heading}
                  ref={(el) => (sectionRefs.current[index] = el)}
                  data-index={index}
                  className="relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.55 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className={`${index === activeIndex ? 'block' : 'hidden'} h-[clamp(260px,70vh,520px)] w-full sm:h-[64vh] sm:min-h-0 sm:max-h-none sm:block lg:h-[70vh]`}>
                    <div className="h-full w-full overflow-hidden bg-neutral-900 shadow-[0_10px_30px_rgba(0,0,0,0.4)] relative rounded-3xl">
                      <LazyImage
                        src={item.image}
                        alt={item.heading}
                        className="absolute inset-0 h-full w-full object-cover opacity-80"
                      />
                    </div>
                  </div>
                </motion.section>
              ))}
            </div>
          </div>
        </div>
      </section>
     
      {/* 3. Welcome / About Sanctuary */}
      <section className="container-lux py-10 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Sanctuary of Stillness"
            title="Sikkim — A Land Beyond the Ordinary"
            subtitle="A considered Himalayan retreat shaped by forest light, generous stillness, and the mountain roads that lead deeper into Sikkim."
          />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="flex flex-col gap-6"
          >
            <p className="text-sm leading-relaxed text-ivory/70 sm:text-base">
              Every suite and villa is crafted from native teak wood, artisanal brass, and floor-to-ceiling panoramic glass. Experience absolute privacy paired with 24/7 dedicated butler service.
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
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Accommodations"
            title="Featured Suites & Villas"
            subtitle="Discover hand-finished sanctuaries designed for restorative rest."
          />
          <Button to="/rooms" variant="outline" className="shrink-0">
            View All Rooms
          </Button>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer(0.12)}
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
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.15)}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WHY_STAY_FEATURES.map((item) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.id}
                variants={fadeUp}
                onClick={() => setSelectedWhyFeatureModal(item)}
                className="group cursor-pointer flex flex-col gap-3 rounded-2xl border border-ivory/10 bg-charcoal/60 p-8 hover:border-champagne/40 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-obsidian text-champagne border border-champagne/20">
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

      {/* 6. Special Offers */}
      <section className="container-lux py-10 sm:py-14 border-t border-ivory/10">
        <SectionHeading
          align="center"
          eyebrow="Curated Escapes"
          title="Offers & Packages"
          subtitle="Exclusive packages for weekend getaways, couples retreats, and extended stays."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {OFFERS.slice(0, 3).map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-champagne/30 bg-charcoal p-6"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden rounded-2xl mb-4">
                  <LazyImage src={offer.image} alt={offer.title} className="h-full w-full object-cover" />
                  <span className="absolute top-3 right-3 rounded-full bg-champagne px-3 py-1 text-xs font-semibold text-obsidian">
                    {offer.discount}
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-champagne font-medium">{offer.tagline}</span>
                <h3 className="font-display text-2xl text-ivory mt-1">{offer.title}</h3>
                <p className="mt-2 text-xs text-ivory/65 leading-relaxed">{offer.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-ivory/10 flex gap-2">
                <button
                  onClick={() => setSelectedOfferModal(offer)}
                  className="flex-1 rounded-xl border border-ivory/15 bg-obsidian py-2.5 text-xs text-ivory hover:border-champagne hover:text-champagne transition-colors"
                >
                  View Offer Details
                </button>
                <button
                  onClick={() => handleBookOffer(offer)}
                  className="flex-1 rounded-xl bg-champagne py-2.5 text-xs font-semibold text-obsidian uppercase tracking-wider"
                >
                  Book Package
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Dining Section */}
      <section className="container-lux py-10 sm:py-14 border-t border-ivory/10">
        <div className="flex flex-col items-center text-center mb-10">
          <SectionHeading
            align="center"
            eyebrow="Gastronomy"
            title="Dining & Menus"
            subtitle="Farm-to-table dining and rare vintage cellar pairings."
          />

          {/* Dining Tabs */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {['Breakfast', 'Lunch', 'Dinner', 'Beverages'].map((cat) => (
              <button
                key={cat}
                onClick={() => setDiningTab(cat)}
                className={`rounded-full px-5 py-2 text-xs uppercase tracking-widest transition-all ${
                  diningTab === cat
                    ? 'bg-champagne text-obsidian font-semibold shadow-md'
                    : 'bg-mist text-ivory/70 border border-ivory/10 hover:text-ivory'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDiningMenu.map((item) => (
            <div key={item.id} className="flex gap-4 rounded-2xl border border-ivory/10 bg-charcoal/60 p-4 items-center">
              <img src={item.image} alt={item.name} className="h-24 w-24 rounded-xl object-cover shrink-0" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    <h4 className="font-display text-lg text-ivory">{item.name}</h4>
                  </div>
                  <span className="font-display text-base text-champagne">{item.price}</span>
                </div>
                <p className="mt-1 text-xs text-ivory/65 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    

      {/* 8. What We Offer — Premium Amenities */}
      <PremiumAmenitiesSection />

      {/* 8b. Farm to Table & Work & Unwind */}
      <FarmAndWorkSection />

      {/* 9. Climate */}
      <section className="container-lux py-10 sm:py-14 border-t border-ivory/10 flex flex-col gap-10">
        <WeatherDashboard />
      </section>

      {/* 11. Guest Reviews with Filter Tabs */}
      <section className="container-lux py-10 sm:py-14 border-t border-ivory/10">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-champagne/10 border border-champagne/30 px-4 py-1.5 text-xs text-champagne font-semibold mb-3">
            ★ 4.8 / 5 Overall Guest Rating
          </div>
          <SectionHeading
            align="center"
            eyebrow="Guest Testimonials"
            title="Stories From Our Residents"
          />

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {REVIEW_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setReviewTab(cat)}
                className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition-all ${
                  reviewTab === cat
                    ? 'bg-champagne text-obsidian font-semibold'
                    : 'bg-mist text-ivory/70 border border-ivory/10 hover:text-ivory'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-3xl border border-ivory/10 bg-charcoal/60 p-6"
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
                  className="h-10 w-10 rounded-full object-cover border border-champagne/30"
                />
                <div>
                  <h4 className="font-display text-sm text-ivory">{rev.name}</h4>
                  <p className="text-[10px] text-ivory/50">{rev.origin}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12. FAQ Accordion */}
      <section className="container-lux py-10 sm:py-14 border-t border-ivory/10">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            align="center"
            eyebrow="Frequently Asked Questions"
            title="Everything You Need to Know"
          />

          <div className="mt-12 flex flex-col gap-3">
            {FAQ_ITEMS.slice(0, 5).map((faq) => {
              const isOpen = activeFaq === faq.id
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-ivory/10 bg-charcoal/60 overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between p-5 text-left text-sm font-medium text-ivory hover:text-champagne transition-colors"
                  >
                    <span>{faq.question}</span>
                    <span className="text-champagne font-bold text-lg">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-ivory/70 leading-relaxed border-t border-ivory/5 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 12b. Stories & Moments (Compact) */}
      <StoriesMomentsSection />

      {/* 13. Contact CTA Banner */}
      <section className="container-lux pb-24 sm:pb-32">
        <div className="relative overflow-hidden rounded-3xl border border-champagne/30 bg-gradient-to-r from-obsidian via-charcoal to-obsidian p-10 sm:p-16 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-champagne">Begin Your Escape</span>
          <h2 className="mt-2 text-4xl sm:text-5xl font-display text-ivory">Ready to Exhale?</h2>
          <p className="mt-4 text-sm sm:text-base text-ivory/70 max-w-xl mx-auto leading-relaxed">
            Reserve your suite or private villa today with instant confirmation and flexible cancellation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary">
              Book Your Stay Now
            </Button>
            <Button to="/contact" variant="outline">
              Inquire With Concierge
            </Button>
          </div>
        </div>
      </section>

      {/* Modals */}
      <RoomRecommenderModal
        isOpen={isRecommenderOpen}
        onClose={() => setIsRecommenderOpen(false)}
      />

      <OffersModal
        isOpen={!!selectedOfferModal}
        onClose={() => setSelectedOfferModal(null)}
        offer={selectedOfferModal}
        onBookOffer={handleBookOffer}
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
    </PageTransition>
  )
}
