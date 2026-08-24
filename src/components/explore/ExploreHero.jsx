import { motion } from 'framer-motion';
import PageBreadcrumb from '../layout/PageBreadcrumb';
import { EXPLORE_RINCHENPONG_BREADCRUMB } from '../../config/pageBreadcrumbs';

export default function ExploreHero() {
  return (
    <section className="relative flex h-[80vh] min-h-[600px] w-full flex-col overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={EXPLORE_RINCHENPONG_BREADCRUMB.image}
          alt="Rinchenpong Landscape"
          className="h-full w-full object-cover object-center"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-obsidian/60 to-obsidian" />
      </div>

      <PageBreadcrumb {...EXPLORE_RINCHENPONG_BREADCRUMB} overlay showTitle={false} />

      <div className="container-lux relative z-10 flex flex-1 flex-col items-center justify-center pb-16 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-champagne uppercase tracking-[0.3em] text-xs font-semibold mb-4 block"
        >
          West Sikkim
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl text-ivory mb-6 tracking-wide drop-shadow-lg"
        >
          Explore <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-ivory via-champagne to-ivory">Rinchenpong</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-ivory/80 max-w-2xl text-lg md:text-xl font-light"
        >
          Discover the beauty, culture and hidden gems of West Sikkim.
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-ivory/60">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-champagne/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
