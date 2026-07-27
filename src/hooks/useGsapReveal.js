import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Attaches a subtle fade + rise reveal to the returned ref when it
 * enters the viewport. Use on section wrappers for scroll-triggered motion.
 */
export function useGsapReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const targets = options.stagger ? el.querySelectorAll('[data-reveal]') : el
      gsap.fromTo(
        targets,
        { opacity: 0, y: options.y ?? 40 },
        {
          opacity: 1,
          y: 0,
          duration: options.duration ?? 1,
          ease: 'power3.out',
          stagger: options.stagger ?? 0,
          scrollTrigger: {
            trigger: el,
            start: options.start ?? 'top 80%',
            once: true,
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [options.duration, options.stagger, options.start, options.y])

  return ref
}
