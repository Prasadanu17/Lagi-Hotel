import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NearbyPlaceCard from './NearbyPlaceCard';
import { NEARBY_PLACES, NEARBY_PLACES_CATEGORIES } from '../../data/exploreRinchenpong';

export default function NearbyPlaces() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPlaces = activeCategory === "All" 
    ? NEARBY_PLACES 
    : NEARBY_PLACES.filter(place => place.category === activeCategory);

  return (
    <section className="py-24 bg-charcoal relative">
      <div className="container-lux">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-champagne uppercase tracking-[0.3em] text-xs font-semibold mb-4 block"
          >
            Discover More
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl text-ivory mb-6"
          >
            Nearby Places to Explore
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-ivory/60 font-light text-lg"
          >
            Discover beautiful attractions and experiences around Rinchenpong and West Sikkim.
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {NEARBY_PLACES_CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-champagne text-obsidian font-medium shadow-lg shadow-champagne/20'
                  : 'border border-ivory/15 text-ivory/70 hover:border-champagne hover:text-champagne'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPlaces.map(place => (
              <NearbyPlaceCard key={place.id} place={place} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPlaces.length === 0 && (
          <div className="text-center text-ivory/50 py-12">
            No places found in this category.
          </div>
        )}

      </div>
    </section>
  );
}
