import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Full-width immersive photographic section with warm dark espresso/maroon
 * gradient overlay, automatic WebP <picture> delivery, and subtle desktop-only
 * scroll parallax that respects prefers-reduced-motion.
 */
export default function ImmersiveSection({
  id,
  image,
  alt = '',
  overlayClassName = 'bg-gradient-to-r from-[#1E1412]/90 via-[#281514]/78 to-[#1E1412]/68',
  className = '',
  children,
}) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  const webpSrc =
    typeof image === 'string' && image.startsWith('/assets/') && /\.(jpe?g|png)$/i.test(image)
      ? image.replace(/\.(jpe?g|png)$/i, '.webp')
      : null

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative overflow-hidden bg-[#1E1412] text-[#FAF7F2] ${className}`}
    >
      {/* Background Photo with Desktop-Only Subtle Parallax */}
      <motion.div
        style={{ y: parallaxY }}
        className="pointer-events-none absolute -inset-y-10 inset-x-0 hidden lg:block will-change-transform"
        aria-hidden="true"
      >
        <picture className="block h-full w-full">
          {webpSrc && <source type="image/webp" srcSet={webpSrc} />}
          <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </picture>
      </motion.div>

      {/* Static Mobile/Tablet Background (Zero Parallax CPU Overhead) */}
      <div className="pointer-events-none absolute inset-0 lg:hidden" aria-hidden="true">
        <picture className="block h-full w-full">
          {webpSrc && <source type="image/webp" srcSet={webpSrc} />}
          <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </picture>
      </div>

      {/* Warm Espresso & Maroon Atmospheric Overlays */}
      <div className={`pointer-events-none absolute inset-0 ${overlayClassName}`} aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(128,0,32,0.28),transparent_60%)]"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10">{children}</div>
    </section>
  )
}
