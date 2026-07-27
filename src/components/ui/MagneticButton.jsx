import { useRef } from 'react'
import { motion } from 'framer-motion'

/**
 * Wraps any element with a subtle magnetic-pull hover interaction.
 * Pass children (usually a Button) and this will nudge them toward the cursor.
 */
export default function MagneticButton({ children, strength = 18, className = '' }) {
  const ref = useRef(null)

  function handleMouseMove(e) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    el.style.setProperty('--mx', `${x / strength}px`)
    el.style.setProperty('--my', `${y / strength}px`)
  }

  function handleMouseLeave() {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--mx', '0px')
    el.style.setProperty('--my', '0px')
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block transition-transform duration-300 ease-out ${className}`}
      style={{ transform: 'translate(var(--mx, 0px), var(--my, 0px))' }}
    >
      {children}
    </motion.div>
  )
}
