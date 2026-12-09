import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Clock, ArrowUpRight, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading'
import LazyImage from '../ui/LazyImage'
import Button from '../ui/Button'
import { fadeUp, staggerContainer } from '../../animations/variants'

export const NEARBY_EXPERIENCES = [
  {
    id: 'sunset-catamaran',
    title: 'Sunset Catamaran Cruise',
    category: 'Coastal',
    distance: '10 mins away',
    duration: '2.5 hours',
    description:
      'Sail along quiet coastal coves as dusk arrives. Complete with curated sparkling wines, artisanal tapas, and panoramic horizon views.',
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1200&auto=format&fit=crop',
    tag: 'Popular',
  },
  {
    id: 'heritage-spice-trail',
    title: 'Heritage Spice Plantation Walk',
    category: 'Culture & Food',
    distance: '15 mins away',
    duration: '3.5 hours',
    description:
      'A private walkthrough of century-old spice gardens followed by an outdoor culinary masterclass led by our master chef.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200&auto=format&fit=crop',
    tag: 'Signature',
  },
  {
    id: 'stargazing-observatory',
    title: 'Stargazing & Astronomy Session',
    category: 'Night Excursion',
    distance: '5 mins away',
    duration: '1.5 hours',
    description:
      'Explore deep-sky constellations through research-grade telescopes from our hilltop terrace with bespoke wine pairings.',
    image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=1200&auto=format&fit=crop',
    tag: 'Exclusive',
  },
  {
    id: 'secret-waterfall-hike',
    title: 'Secret Waterfall & Forest Hike',
    category: 'Nature',
    distance: '20 mins away',
    duration: '3 hours',
    description:
      'Guided trek through lush coastal rainforest leading to a hidden natural freshwater pool. Gourmet breakfast picnic included.',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1200&auto=format&fit=crop',
    tag: 'Adventure',
  },
  {
    id: 'old-town-artisan-walk',
    title: 'Old Town Artisan & Market Discovery',
    category: 'Culture & Food',
    distance: '25 mins away',
    duration: '4 hours',
    description:
      'Discover historic streets, brass artisan workshops, hidden tea stalls, and local handicraft ateliers with a cultural historian.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
    tag: 'Culture',
  },
  {
    id: 'seaside-sound-healing',
    title: 'Dawn Yoga & Sound Bath Sanctuary',
    category: 'Wellness',
    distance: '5 mins away',
    duration: '1 hour',
    description:
      'Revitalizing morning session on private shoreline, complemented by meditative Tibetan sound bowls and cold-pressed botanical juices.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop',
    tag: 'Wellness',
  },
]

const CATEGORIES = ['All', 'Coastal', 'Culture & Food', 'Nature', 'Wellness', 'Night Excursion']

export default function ExperiencesNearbySection({ title = 'Experiences Nearby', eyebrow = 'Curated Excursions' }) {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredExperiences =
    selectedCategory === 'All'
      ? NEARBY_EXPERIENCES
      : NEARBY_EXPERIENCES.filter((item) => item.category === selectedCategory)

  return (
    <section className="container-lux py-24 sm:py-32">
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle="Explore handpicked destinations and bespoke adventures just moments away from Hotel Golden Pagoda sanctuary."
        />
        <div className="hidden shrink-0 md:block">
          <Button to="/travel" variant="outline" className="gap-2">
            <Compass size={16} /> View Travel Map
          </Button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-12 flex flex-wrap items-center gap-2.5 border-b border-ivory/10 pb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`relative rounded-full px-5 py-2 text-xs uppercase tracking-widest transition-all duration-300 ${
              selectedCategory === cat
                ? 'bg-champagne text-obsidian font-medium shadow-md shadow-champagne/10'
                : 'bg-mist text-ivory/70 hover:bg-ivory/10 hover:text-ivory'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Experience Cards Grid */}
      <motion.div
        layout
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer(0.1)}
        className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredExperiences.map((exp) => (
            <motion.article
              layout
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-ivory/10 bg-charcoal/60 hover:border-champagne/40 transition-colors duration-500"
            >
              {/* Image Container */}
              <div className="relative h-64 w-full overflow-hidden">
                <LazyImage
                  src={exp.image}
                  alt={exp.title}
                  className="h-full w-full object-cover"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />

                {/* Top Badge */}
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full bg-obsidian/75 backdrop-blur-md px-3 py-1 text-[11px] font-medium tracking-wider text-champagne uppercase border border-champagne/20">
                    {exp.tag}
                  </span>
                </div>

                {/* Distance Badge */}
                <div className="absolute right-4 bottom-4 flex items-center gap-1.5 rounded-full bg-obsidian/80 backdrop-blur-sm px-3 py-1 text-xs text-ivory/90 border border-ivory/10">
                  <MapPin size={12} className="text-champagne" />
                  <span>{exp.distance}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-champagne-light/80 mb-2">
                    <span>{exp.category}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} /> {exp.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-ivory group-hover:text-champagne transition-colors duration-300">
                    {exp.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/65">
                    {exp.description}
                  </p>
                </div>

                {/* Card Action Link */}
                <div className="mt-6 pt-4 border-t border-ivory/10 flex items-center justify-between">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-champagne hover:text-champagne-light transition-colors"
                  >
                    <span>Inquire with Concierge</span>
                    <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Bottom Concierge Banner */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        className="mt-16 relative overflow-hidden rounded-3xl border border-champagne/30 bg-gradient-to-r from-obsidian-soft via-charcoal to-obsidian-soft p-8 sm:p-12 text-center"
      >
        <div className="mx-auto max-w-2xl flex flex-col items-center">
          <span className="text-xs uppercase tracking-[0.3em] text-champagne">Personalized Concierge</span>
          <h3 className="mt-2 text-3xl sm:text-4xl font-display text-ivory">Want a Tailored Itinerary?</h3>
          <p className="mt-4 text-sm sm:text-base text-ivory/70 leading-relaxed max-w-xl">
            Our local experiences desk can arrange private guides, luxury chauffeur transfers, and exclusive VIP access for any custom activity during your stay.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary">
              Contact Concierge
            </Button>
            <Button to="/travel" variant="outline">
              Explore Destinations
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
