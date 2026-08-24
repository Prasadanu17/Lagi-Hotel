import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function ExploreCTA() {
  return (
    <section className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1542289659-19aa01f56608?auto=format&fit=crop&q=80"
          alt="Book your stay at Hotel Shivratna"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/90" />
      </div>

      <div className="container-lux relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-champagne uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">
            Experience the Magic
          </span>
          
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-ivory mb-8 leading-tight">
            Your Rinchenpong <br />
            <span className="italic text-champagne">Journey Begins Here</span>
          </h2>
          
          <p className="text-ivory/70 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto">
            Stay at Hotel Shivratna and discover the beauty of Sikkim from Rinchenpong. Let us make your stay memorable.
          </p>
          
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-champagne via-champagne-light to-champagne text-obsidian uppercase tracking-widest text-sm font-semibold hover:shadow-xl hover:shadow-champagne/20 transition-all duration-300 transform hover:-translate-y-1"
          >
            Book Your Stay
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
