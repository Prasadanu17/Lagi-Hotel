import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import LazyImage from '../components/ui/LazyImage'
import LightboxModal from '../components/common/LightboxModal'
import { GALLERY_IMAGES } from '../data/content'

const CATEGORIES = ['All', 'Rooms', 'Suites', 'Pool', 'Dining', 'Spa', 'Beach', 'Villas', 'Events']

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
        <title>Photo Gallery — Lagi Hotel Sanctuary</title>
        <meta
          name="description"
          content="Browse high-resolution photographs of Lagi Hotel suites, private villas, infinity pool, spa, and dining venues."
        />
      </Helmet>

      {/* Header */}
      <section className="container-lux pt-36 pb-16 sm:pt-44 sm:pb-20 text-center">
        <SectionHeading
          eyebrow="Visual Odyssey"
          title="Sanctuary Photo Gallery"
          subtitle="Explore the architecture, coastal vistas, and serene interiors of Lagi Hotel."
          align="center"
        />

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
      </section>

      {/* Gallery Grid */}
      <section className="container-lux pb-28">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => (
              <motion.div
                layout
                key={img.src}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => openLightbox(idx)}
                className="group relative h-80 overflow-hidden rounded-3xl cursor-pointer border border-ivory/10 bg-charcoal"
              >
                <LazyImage
                  src={img.src}
                  alt={img.category}
                  className="h-full w-full object-cover"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="rounded-full bg-obsidian/80 px-3 py-1 text-xs text-champagne uppercase font-medium">
                    {img.category}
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
