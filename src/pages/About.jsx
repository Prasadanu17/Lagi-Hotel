import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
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

      {/* Values */}
      <section className="container-lux py-14 sm:py-20">
        <SectionHeading align="center" eyebrow="What Guides Us" title="Our Values" />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_REPLAY}
          variants={staggerContainer(0.16)}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3"
        >
          {VALUES.map((v) => (
            <motion.div
              key={v.title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-3 rounded-2xl border border-ivory/10 p-8 hover:border-champagne/40 transition-colors"
            >
              <h3 className="font-display text-xl text-champagne">{v.title}</h3>
              <p className="text-sm leading-relaxed text-ivory/60">{v.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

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
