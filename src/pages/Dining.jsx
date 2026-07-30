import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Clock, Utensils, Star, Calendar } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import LazyImage from '../components/ui/LazyImage'
import Button from '../components/ui/Button'
import BookingFormModal from '../components/booking/BookingFormModal'
import { DINING_VENUES, MENU_ITEMS, DINING_CATEGORIES } from '../data/dining'
import { fadeUp, staggerContainer } from '../animations/variants'

export default function Dining() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [isReserveOpen, setIsReserveOpen] = useState(false)

  const filteredMenu =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory)

  return (
    <PageTransition>
      <Helmet>
        <title>Dining & Gastronomy — Lagi Hotel</title>
        <meta
          name="description"
          content="Experience farm-to-table seafood, open-fire grills, and rare vintage wines at Lagi Hotel."
        />
      </Helmet>

      {/* Header */}
      <section className="container-lux pt-36 pb-16 sm:pt-44 sm:pb-20 text-center">
        <SectionHeading
          eyebrow="Culinary Heritage"
          title="Fine Dining & Cellars"
          subtitle="A feast for the senses, from morning organic harvests to twilight oceanfront grills."
          align="center"
        />

        <div className="mt-8">
          <Button onClick={() => setIsReserveOpen(true)} variant="primary">
            Reserve a Dining Table
          </Button>
        </div>
      </section>

      {/* Dining Venues Showcase */}
      <section className="container-lux pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {DINING_VENUES.map((venue) => (
            <div
              key={venue.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal p-6"
            >
              <div>
                <div className="relative h-60 w-full overflow-hidden rounded-2xl mb-5">
                  <LazyImage
                    src={venue.image}
                    alt={venue.name}
                    className="h-full w-full object-cover"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-obsidian/80 px-3 py-1 text-[10px] uppercase tracking-wider text-champagne border border-champagne/20">
                    {venue.dressCode}
                  </span>
                </div>

                <span className="text-[10px] uppercase tracking-widest text-champagne">{venue.tagline}</span>
                <h3 className="font-display text-2xl text-ivory mt-1">{venue.name}</h3>
                <p className="mt-3 text-xs text-ivory/70 leading-relaxed">{venue.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-ivory/10 flex items-center justify-between text-xs text-champagne">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} /> {venue.hours}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Menu Showcase Section */}
      <section className="container-lux py-20 border-t border-ivory/10">
        <div className="flex flex-col items-center text-center mb-12">
          <SectionHeading
            align="center"
            eyebrow="Signature Menu"
            title="Chef’s Curated Selection"
            subtitle="Explore our seasonal dishes prepared with organic ingredients."
          />

          {/* Category Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {DINING_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs uppercase tracking-widest transition-all ${
                  selectedCategory === cat
                    ? 'bg-champagne text-obsidian font-semibold shadow-md shadow-champagne/10'
                    : 'bg-mist text-ivory/70 border border-ivory/10 hover:text-ivory'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          initial="hidden"
          animate="show"
          variants={staggerContainer(0.1)}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {filteredMenu.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-2xl border border-ivory/10 bg-charcoal/60 p-4 sm:p-5 items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-24 w-24 sm:h-28 sm:w-28 rounded-xl object-cover shrink-0"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'
                        }`}
                        title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                      />
                      <h4 className="font-display text-lg text-ivory">{item.name}</h4>
                    </div>
                    <span className="font-display text-base text-champagne">{item.price}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-ivory/65 leading-relaxed">{item.description}</p>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-wider text-champagne-light">
                    {item.category}
                  </span>
                  {item.isPopular && (
                    <span className="rounded-full bg-champagne/20 px-2 py-0.5 text-[9px] text-champagne border border-champagne/30">
                      Popular
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Reservation Modal */}
      <BookingFormModal
        isOpen={isReserveOpen}
        onClose={() => setIsReserveOpen(false)}
        selectedRoom={{ name: 'Coastal Table Dining Reservation' }}
      />
    </PageTransition>
  )
}
