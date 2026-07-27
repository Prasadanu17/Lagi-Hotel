import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { GALLERY_IMAGES } from '../../data/content'
import LazyImage from '../ui/LazyImage'
import { fadeUp, staggerContainer } from '../../animations/variants'

export default function GalleryGrid() {
  const categories = useMemo(
    () => ['All', ...new Set(GALLERY_IMAGES.map((g) => g.category))],
    []
  )
  const [active, setActive] = useState('All')

  const filtered =
    active === 'All' ? GALLERY_IMAGES : GALLERY_IMAGES.filter((g) => g.category === active)

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
              active === cat
                ? 'border-champagne bg-champagne text-obsidian'
                : 'border-ivory/20 text-ivory/70 hover:border-champagne hover:text-champagne'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div
        key={active}
        initial="hidden"
        animate="show"
        variants={staggerContainer(0.08)}
        className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4"
      >
        {filtered.map((img, i) => (
          <motion.div key={img.src + i} variants={fadeUp} className="break-inside-avoid overflow-hidden rounded-2xl">
            <LazyImage
              src={img.src}
              alt={img.category}
              className="w-full"
              imgClassName="transition-transform duration-700 ease-out hover:scale-110"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
