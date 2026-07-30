import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import LazyImage from '../components/ui/LazyImage'
import StatsSection from '../components/sections/StatsSection'
import AmbientScene from '../components/three/AmbientScene'
import ExperiencesNearbySection from '../components/sections/ExperiencesNearbySection'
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
        <title>About — Lagi Hotel</title>
        <meta
          name="description"
          content="Learn the story behind Lagi Hotel — an independent luxury property built around slow living and coastal craftsmanship."
        />
      </Helmet>

      {/* Header */}
      <section className="relative flex h-[60vh] items-end overflow-hidden">
        <LazyImage
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2000&auto=format&fit=crop"
          alt="Lagi Hotel grounds"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/10" />
        <div className="container-lux relative pb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4 block text-xs uppercase tracking-[0.35em] text-champagne-light"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="max-w-2xl text-5xl sm:text-6xl lg:text-7xl"
          >
            Built Slowly, On Purpose
          </motion.h1>
        </div>
      </section>

      {/* Story */}
      <section className="container-lux py-24 sm:py-32">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Since 2008"
            title="A Family Vision, Grown Into a Sanctuary"
            subtitle="Lagi Hotel began as a single heritage bungalow, restored by hand over two years. Today it has grown into a 12-acre coastal reserve — but the intention remains the same: a place where guests can exhale."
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

      {/* Values */}
      <section className="container-lux py-24 sm:py-32">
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

      {/* Experiences Nearby */}
      <ExperiencesNearbySection />

      {/* Gallery strip */}
      <section className="container-lux pb-24 sm:pb-32">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop',
          ].map((src, i) => (
            <LazyImage key={src} src={src} alt="Lagi Hotel" className={`aspect-square rounded-2xl ${i % 2 ? 'sm:mt-8' : ''}`} />
          ))}
        </div>
      </section>

    </PageTransition>
  )
}
