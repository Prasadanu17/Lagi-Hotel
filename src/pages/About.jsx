import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import ImmersiveSection from '../components/ui/ImmersiveSection'
import LazyImage from '../components/ui/LazyImage'
import Button from '../components/ui/Button'
import RoomCard from '../components/rooms/RoomCard'
import StatsSection from '../components/sections/StatsSection'
import AboutHighlightsSection from '../components/sections/AboutHighlightsSection'
import PremiumAmenitiesSection from '../components/sections/PremiumAmenitiesSection'
import { ROOMS } from '../data/rooms'
import { fadeUp, imageReveal, staggerContainer, VIEWPORT_REPLAY } from '../animations/variants'

const VALUES = [
  {
    title: 'Presence Over Performance',
    text: 'Our service is attentive without being intrusive — anticipating needs before they\u2019re spoken.',
  },
  {
    title: 'Rooted in Place',
    text: 'From materials to menus, every detail draws from the hillsides and local traditions that surround us.',
  },
  {
    title: 'Considered Sustainability',
    text: 'Solar power, greywater recycling, and locally sourced everything — luxury without excess.',
  },
]

export default function About() {
  return (
    <PageTransition>
      <Helmet>
        <title>About — Hotel Golden Pagoda</title>
        <meta
          name="description"
          content="Learn the story behind Hotel Golden Pagoda — located on iconic M.G. Marg, Gangtok, Sikkim."
        />
      </Helmet>

      {/* About Hotel Golden Pagoda — Sticky Scroll Carousel */}
      <AboutHighlightsSection />

      <div className="container-lux py-6">
        <StatsSection />
      </div>

      {/* Accommodations — Featured Suites & Villas */}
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

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_REPLAY}
          variants={staggerContainer(0.16)}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {ROOMS.slice(0, 3).map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </motion.div>
      </section>

      {/* What We Offer — Premium Amenities */}
      <PremiumAmenitiesSection />

      {/* Values — Immersive Two-Column Composition */}
      <ImmersiveSection
        image="/assets/hotel/facade/IMG_6854.jpg"
        alt="Hotel Golden Pagoda on M.G. Marg, Gangtok"
        className="py-16 sm:py-24 mb-14"
      >
        <div className="container-lux grid gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <span className="text-xs uppercase tracking-[0.35em] text-[#E5D5C3]">
              What Guides Us
            </span>
            <h2 className="font-display text-3xl sm:text-5xl leading-[1.08] text-[#FAF7F2]">
              Our Values &amp; Hospitality
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#FAF7F2]/85">
              Rooted in the pedestrian calm of M.G. Marg, every stay is shaped by discreet service, local Himalayan craft, and thoughtful comfort.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Button
                to="/rooms"
                variant="outline"
                className="border-[#FAF7F2]/50 text-[#FAF7F2] hover:bg-[#800020] hover:border-[#800020] hover:text-white"
              >
                Explore Rooms
              </Button>
              <Button to="/contact" variant="primary">
                Contact Concierge
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            variants={staggerContainer(0.16)}
            className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-3"
          >
            {VALUES.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-3 rounded-2xl border border-[#FAF7F2]/20 bg-[#FAF7F2]/10 p-6 backdrop-blur-md hover:border-[#E5D5C3]/50 transition-colors"
              >
                <h3 className="font-display text-xl text-[#E5D5C3]">{v.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#FAF7F2]/80">{v.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </ImmersiveSection>

      {/* Gallery strip */}
      <section className="container-lux pb-24 sm:pb-32">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_REPLAY}
          variants={staggerContainer(0.16)}
          className="grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {[
            '/assets/hotel/facade/IMG_6809.jpg',
            '/assets/hotel/king-large/IMG_4827.jpg',
            '/assets/hotel/king/IMG_6992.jpg',
            '/assets/hotel/facade/IMG_6882.jpg',
          ].map((src, i) => (
            <motion.div key={src} variants={imageReveal} className={i % 2 ? 'sm:mt-8' : ''}>
              <LazyImage src={src} alt="Hotel Golden Pagoda" className="aspect-square rounded-2xl" />
            </motion.div>
          ))}
        </motion.div>
      </section>

    </PageTransition>
  )
}
