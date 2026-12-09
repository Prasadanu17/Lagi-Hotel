import { motion } from 'framer-motion'
import { fadeUp } from '../../animations/variants'

/**
 * Consistent eyebrow + heading + subtext pattern used at the top of every section.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={fadeUp}
      className={`flex flex-col gap-4 max-w-2xl ${alignment}`}
    >
      {eyebrow && (
        <span
          className={`text-xs sm:text-sm uppercase tracking-[0.35em] ${
            light ? 'text-champagne-light' : 'text-champagne'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.08]">{title}</h2>
      {subtitle && (
        <p className="font-serif-lux text-base sm:text-xl text-ivory/70 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
