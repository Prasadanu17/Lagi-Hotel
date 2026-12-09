export const EASE_OUT_LUX = [0.22, 1, 0.36, 1]

export const VIEWPORT_ONCE = { once: true, amount: 0.22 }
export const VIEWPORT_REPLAY = { once: false, amount: 0.22 }

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease: EASE_OUT_LUX },
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.95, ease: EASE_OUT_LUX } },
}

export const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.0, ease: EASE_OUT_LUX },
  },
}

export const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.0, ease: EASE_OUT_LUX },
  },
}

export const imageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.04,
    clipPath: 'inset(12% 0% 0% 0%)',
  },
  show: {
    opacity: 1,
    scale: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: 1.05, ease: EASE_OUT_LUX },
  },
}

export const staggerContainer = (stagger = 0.16, delay = 0.06) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
})

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.95, ease: EASE_OUT_LUX },
  },
}

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT_LUX } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.35, ease: EASE_OUT_LUX } },
}

export const textReveal = {
  hidden: { y: '100%', opacity: 0 },
  show: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.95, ease: EASE_OUT_LUX },
  },
}
