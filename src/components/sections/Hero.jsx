import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import Hero3DScene from './Hero3DScene'
import Button from '../ui/Button'


// Import local video
import sliderVideo from '../../assets/video/slider.mp4'

const SLIDES = [
  {
    type: 'video',
    src: sliderVideo,
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2000&auto=format&fit=crop',
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2000&auto=format&fit=crop',
  },
]

export default function Hero() {
  const [active, setActive] = useState(0)

  const sectionRef = useRef(null)

  // --------------------------------------------------
  // Scroll Animation
  // --------------------------------------------------

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', '30%']
  )

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.8],
    [1, 0]
  )

  // --------------------------------------------------
  // Background Slider
  // --------------------------------------------------

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[100svh] w-full items-center overflow-hidden"
    >
      {/* ==================================================
          BACKGROUND SLIDER
      ================================================== */}

      <motion.div
        style={{ y }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        {SLIDES.map((slide, index) => (
          <motion.div
            key={index}
            initial={false}
            animate={{
              opacity: active === index ? 1 : 0,
              scale: active === index ? 1.08 : 1,
            }}
            transition={{
              opacity: {
                duration: 1.4,
                ease: 'easeInOut',
              },
              scale: {
                duration: 6,
                ease: 'linear',
              },
            }}
            className="absolute inset-0"
          >
            {slide.type === 'video' ? (
              <video
                key={active}
                src={slide.src}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${slide.src})`,
                }}
              />
            )}
          </motion.div>
        ))}

        {/* Bottom Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/70" />

        {/* Side Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-obsidian/60" />
      </motion.div>

      <Hero3DScene sectionRef={sectionRef} />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(6,18,18,0.34)_100%)]" />

      {/* ==================================================
          CONTENT
      ================================================== */}

      <motion.div
        style={{ opacity }}
        className="container-lux relative z-10 flex flex-col items-center gap-6 pt-12 text-center sm:gap-8"
      >
        {/* Location */}
        <motion.span
          initial={{
            opacity: 0,
            y: 16,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="text-xs uppercase tracking-[0.4em] text-champagne-light"
        >
          Rinchenpong, West Sikkim
        </motion.span>

        <motion.h1
          initial={{
            y: 80,
            opacity: 0,
          }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          transition={{
            duration: 1,
          }}
          className="max-w-5xl text-5xl leading-[0.95] md:text-7xl lg:text-8xl"
        >
          The Ascent
        </motion.h1>

        {/* Second Heading */}
        <motion.h2
          initial={{
            y: 80,
            opacity: 0,
          }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
          className="font-serif-lux text-5xl italic text-champagne md:text-7xl lg:text-8xl"
        >
          Into Sikkim
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{
            opacity: 0,
            y: 16,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.8,
          }}
          className="max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg"
        >
          Leave the ordinary behind. Follow mountain roads through cloud,
          forest, and silence to a slower kind of luxury in the Himalayas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <Button to="/contact" className="group inline-flex items-center gap-3">
            Begin your journey
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
          <Button to="/travel" variant="outline">Explore Sikkim</Button>
        </motion.div>
      </motion.div>

      {/* ==================================================
          SCROLL INDICATOR
      ================================================== */}

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1.5,
        }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-ivory/70"
      >
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.8,
          }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </motion.div>
    </section>
  )
}