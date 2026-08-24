import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';

export default function NearbyPlaceCard({ place }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="group relative rounded-2xl overflow-hidden bg-charcoal border border-ivory/5 hover:border-champagne/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
        
        {/* Category Tag */}
        <div className="absolute top-4 left-4 bg-obsidian/80 backdrop-blur-sm border border-ivory/10 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider text-champagne">
          {place.category}
        </div>
      </div>

      {/* Content */}
      <div className="relative p-6 bg-charcoal">
        <h4 className="font-display text-xl text-ivory mb-2 group-hover:text-champagne transition-colors">
          {place.name}
        </h4>
        <p className="text-sm text-ivory/60 font-light mb-4 line-clamp-2">
          {place.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1.5 text-xs text-ivory/40 uppercase tracking-widest">
            <MapPin size={12} className="text-champagne" />
            {place.distance}
          </div>
          
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-champagne opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            <span>Explore</span>
            <ArrowRight size={14} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
