import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import LazyImage from '../ui/LazyImage'
import { fadeUp } from '../../animations/variants'

export default function ExperienceCard({ experience }) {
  return (
    <motion.div variants={fadeUp} className="group flex flex-col gap-5 sm:flex-row sm:items-center">
      <LazyImage
        src={experience.image}
        alt={experience.title}
        className="h-64 w-full rounded-2xl sm:h-48 sm:w-64 shrink-0"
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="flex flex-col gap-2 border-b border-ivory/10 pb-5 sm:border-none sm:pb-0">
        <h3 className="font-display text-2xl">{experience.title}</h3>
        <p className="text-sm leading-relaxed text-ivory/60">{experience.description}</p>
        <span className="mt-1 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-champagne">
          <Clock size={14} /> {experience.duration}
        </span>
      </div>
    </motion.div>
  )
}
