import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import LazyImage from '../components/ui/LazyImage'
import StatsSection from '../components/sections/StatsSection'
import AmbientScene from '../components/three/AmbientScene'
import AboutHighlightsSection from '../components/sections/AboutHighlightsSection'
import { fadeUp, staggerContainer } from '../animations/variants'

const VALUES = [
  {
    title: 'Presence Over Performance',
    text: 'Our service is attentive without being intrusive — anticipating needs before they\u2019re spoken.',
  },
  {
    title: 'Rooted in Place',
    text: 'From materials to menus, every detail draws from the coastline and villages that surround us.',
  },
  {
    title: 'Considered Sustainability',
    text: 'Solar power, greywater recycling, and locally sourced everything — luxury without excess.',
  },
]
const NEARBY_EXPERIENCES = [
  {
    heading: 'Taste what the locals eat',
    caption: 'Hidden Food Gems',
    text: 'Beyond Mall Road and tourist menus lies the real flavour of Darjeeling. From steaming momos in tucked-away corners to family-run kitchens and early-morning tea stalls, discover the spots locals swear by.',
    button: 'Explore food',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Skip the tourist traps',
    caption: 'Real local spots',
    text: 'Trade crowded menus for neighbourhood tables and streetside vendors that are loved by people who live here, not by passing tour groups.',
    button: 'Find local eats',
    image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Find places locals trust',
    caption: 'Off the beaten path',
    text: 'Discover intimate cafés, hidden food stalls, and small restaurants that prioritise flavour, community, and the stories behind every meal.',
    button: 'See the guide',
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Transparent fares. Reliable rides.',
    caption: 'Travel with confidence',
    text: 'Move between destinations with ease — expert recommendations, reliable transfers, and local guidance so nothing gets in the way of the day.',
    button: 'Book transport',
    image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Go beyond sightseeing',
    caption: 'More than the checklist',
    text: 'This section is not about ticking boxes — it is about discovering the meals, walks, and hidden moments that make the destination feel alive.',
    button: 'Explore more',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1400&auto=format&fit=crop',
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

      {/* Story */}
      <section className="container-lux py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="M.G. Marg, Gangtok"
            title="Himalayan Warmth in the Heart of Gangtok"
            subtitle="Positioned directly on Gangtok's iconic pedestrian boulevard, M.G. Marg, Hotel Golden Pagoda places you steps from vibrant cafes, handicraft boutiques, and cultural landmarks — with serene rooms, all-day dining, and a rooftop restaurant & bar overlooking the hills."
          />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            className="h-72 rounded-2xl bg-charcoal sm:h-96"
          >
            <AmbientScene />
          </motion.div>
        </div>
      </section>

      <div className="container-lux">
        <StatsSection />
      </div>

      {/* About Hotel Golden Pagoda — Sticky Scroll Carousel */}
      <AboutHighlightsSection />

      {/* Values */}
      <section className="container-lux py-14 sm:py-20">
        <SectionHeading align="center" eyebrow="What Guides Us" title="Our Values" />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.15)}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3"
        >
          {VALUES.map((v) => (
            <motion.div
              key={v.title}
              variants={fadeUp}
              className="flex flex-col gap-3 rounded-2xl border border-ivory/10 p-8"
            >
              <h3 className="font-display text-xl text-champagne">{v.title}</h3>
              <p className="text-sm leading-relaxed text-ivory/60">{v.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Gallery strip */}
      <section className="container-lux pb-24 sm:pb-32">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            '/assets/hotel/facade/IMG_6809.jpg',
            '/assets/hotel/king-large/IMG_4827.jpg',
            '/assets/hotel/king/IMG_6992.jpg',
            '/assets/hotel/facade/IMG_6882.jpg',
          ].map((src, i) => (
            <LazyImage key={src} src={src} alt="Hotel Golden Pagoda" className={`aspect-square rounded-2xl ${i % 2 ? 'sm:mt-8' : ''}`} />
          ))}
        </div>
      </section>

    </PageTransition>
  )
}
