import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Attaches a subtle fade + rise reveal to the returned ref when it
 * enters the viewport. Respects prefers-reduced-motion.
 */
export function useGsapReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const targets = options.stagger ? el.querySelectorAll('[data-reveal]') : el
      gsap.fromTo(
        targets,
        { opacity: 0, y: options.y ?? 40 },
        {
          opacity: 1,
          y: 0,
          duration: options.duration ?? 1.0,
          ease: 'power3.out',
          stagger: options.stagger ?? 0.16,
          scrollTrigger: {
            trigger: el,
            start: options.start ?? 'top 78%',
            toggleActions: options.once ? 'play none none none' : 'play none none reverse',
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [options.duration, options.once, options.stagger, options.start, options.y])

  return ref
}
