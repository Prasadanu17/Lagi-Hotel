import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Sparkles, X } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import LazyImage from '../components/ui/LazyImage'
import { HOTEL_FACILITIES, FACILITY_CATEGORIES } from '../data/facilities'
import { staggerContainer, fadeUp } from '../animations/variants'

export default function Facilities() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeFacilityModal, setActiveFacilityModal] = useState(null)

  const filteredFacilities =
    selectedCategory === 'All'
      ? HOTEL_FACILITIES
      : HOTEL_FACILITIES.filter((f) => f.category === selectedCategory)

  return (
    <PageTransition>
      <Helmet>
        <title>Facilities & Amenities — Lagi Hotel</title>
        <meta
          name="description"
          content="Discover the amenities at Lagi Hotel: Infinity Pool, Serenity Spa, Private Beach, Wine Cellar, and Executive Business Pavilion."
        />
      </Helmet>

      {/* Header */}
      <section className="container-lux pt-36 pb-16 sm:pt-44 sm:pb-20 text-center">
        <SectionHeading
          eyebrow="World-Class Experience"
          title="Resort Facilities & Amenities"
          subtitle="Designed to nurture wellness, deep relaxation, culinary indulgence, and seamless security."
          align="center"
        />

        {/* Category Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {FACILITY_CATEGORIES.map((cat) => (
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
      </section>

      {/* Facilities Grid */}
      <section className="container-lux pb-28">
        <motion.div
          layout
          initial="hidden"
          animate="show"
          variants={staggerContainer(0.1)}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredFacilities.map((fac) => (
              <motion.article
                layout
                key={fac.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal/70 hover:border-champagne/40 transition-colors"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <LazyImage
                    src={fac.image}
                    alt={fac.name}
                    className="h-full w-full object-cover"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-obsidian/80 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-wider text-champagne border border-champagne/20">
                    {fac.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-2xl text-ivory group-hover:text-champagne transition-colors">
                      {fac.name}
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ivory/65">
                      {fac.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {fac.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1 rounded-md bg-mist px-2.5 py-1 text-[11px] text-ivory/80 border border-ivory/5"
                        >
                          <Check size={12} className="text-champagne" /> {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveFacilityModal(fac)}
                    className="mt-6 pt-4 border-t border-ivory/10 flex items-center justify-between text-xs uppercase tracking-widest text-champagne font-medium hover:underline text-left"
                  >
                    <span>View Facility Details</span>
                    <Sparkles size={14} />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Facility Feature Modal */}
      <AnimatePresence>
        {activeFacilityModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveFacilityModal(null)}
              className="fixed inset-0 bg-obsidian/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-ivory/10 pb-4 mb-4">
                <span className="text-xs uppercase tracking-widest text-champagne">
                  {activeFacilityModal.category}
                </span>
                <button
                  onClick={() => setActiveFacilityModal(null)}
                  className="rounded-full bg-mist p-1.5 text-ivory/70 hover:text-ivory"
                >
                  <X size={18} />
                </button>
              </div>

              <img
                src={activeFacilityModal.image}
                alt={activeFacilityModal.name}
                className="h-56 w-full rounded-2xl object-cover mb-4"
              />

              <h3 className="font-display text-3xl text-ivory">{activeFacilityModal.name}</h3>
              <p className="mt-3 text-sm text-ivory/75 leading-relaxed">{activeFacilityModal.description}</p>

              <div className="mt-6 pt-4 border-t border-ivory/10">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-champagne mb-3">Key Facility Highlights</h4>
                <div className="grid grid-cols-2 gap-2">
                  {activeFacilityModal.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-ivory">
                      <Check size={14} className="text-champagne" /> {h}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
