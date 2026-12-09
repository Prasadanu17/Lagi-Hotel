import { motion } from 'framer-motion'
import { EASE_OUT_LUX, VIEWPORT_REPLAY, staggerContainer } from '../../animations/variants'

const headingChild = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease: EASE_OUT_LUX },
  },
}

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
      viewport={VIEWPORT_REPLAY}
      variants={staggerContainer(0.14, 0)}
      className={`flex flex-col gap-4 max-w-2xl ${alignment}`}
    >
      {eyebrow && (
        <motion.span
          variants={headingChild}
          className={`text-xs sm:text-sm uppercase tracking-[0.35em] ${
            light ? 'text-champagne-light' : 'text-champagne'
          }`}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={headingChild}
        className="text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.08]"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={headingChild}
          className="font-serif-lux text-base sm:text-xl text-ivory/70 leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
