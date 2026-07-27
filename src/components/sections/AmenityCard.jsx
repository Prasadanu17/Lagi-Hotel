import { motion } from 'framer-motion'
import LazyImage from '../ui/LazyImage'
import { fadeUp } from '../../animations/variants'

export default function AmenityCard({ amenity }) {
  return (
    <motion.div variants={fadeUp} className="group relative overflow-hidden rounded-2xl">
      <LazyImage
        src={amenity.image}
        alt={amenity.title}
        className="h-80 w-full"
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-6">
        <h3 className="font-display text-xl sm:text-2xl">{amenity.title}</h3>
        <p className="max-w-xs text-sm leading-relaxed text-ivory/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          {amenity.description}
        </p>
      </div>
    </motion.div>
  )
}
