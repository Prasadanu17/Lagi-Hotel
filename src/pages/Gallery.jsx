import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import LazyImage from '../components/ui/LazyImage'
import LightboxModal from '../components/common/LightboxModal'
import { GALLERY_IMAGES } from '../data/content'
import { fadeUp, imageReveal, staggerContainer, VIEWPORT_REPLAY } from '../animations/variants'

const CATEGORIES = ['All', 'King Large', 'King', 'Queen', 'Standard', 'Facade & Common Areas']

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filteredImages =
    selectedCategory === 'All'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === selectedCategory)

  const openLightbox = (index) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  return (
    <PageTransition>
      <Helmet>
        <title>Photo Gallery — Hotel Golden Pagoda, M.G. Marg, Gangtok</title>
        <meta
          name="description"
          content="Browse high-resolution photographs of Hotel Golden Pagoda rooms, lobby, facade, and common areas on M.G. Marg, Gangtok."
        />
      </Helmet>

      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_REPLAY}
        variants={fadeUp}
        className="container-lux pb-8 pt-4 text-center"
      >
        {/* Category Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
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
      </motion.section>

      {/* Gallery Grid */}
      <section className="container-lux pb-28">
        <motion.div
          layout
          variants={staggerContainer(0.14)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_REPLAY}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => (
              <motion.div
                layout
                key={img.src}
                variants={imageReveal}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                onClick={() => openLightbox(idx)}
                className="group relative h-80 overflow-hidden rounded-3xl cursor-pointer border border-ivory/10 bg-charcoal"
              >
                <LazyImage
                  src={img.src}
                  alt={img.title || img.category}
                  className="h-full w-full object-cover"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="rounded-full bg-obsidian/85 px-3 py-1 text-xs text-champagne uppercase font-medium truncate">
                    {img.title || img.category}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-champagne text-obsidian">
                    <Maximize2 size={14} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        images={filteredImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : filteredImages.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < filteredImages.length - 1 ? prev + 1 : 0))}
      />
    </PageTransition>
  )
}
