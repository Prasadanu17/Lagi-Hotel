import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import FloatingBookingWidget from './FloatingBookingWidget'


const sliderVideo = 'https://v1.pinimg.com/videos/iht/720p/0a/ab/6c/0aab6c22ff671980fef37d6fbf37fd07.mp4'

const SLIDES = [
  { type: 'video', src: sliderVideo },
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
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  useEffect(() => {
    const id = setInterval(() => setActive((v) => (v + 1) % SLIDES.length), 6000)
    return () => clearInterval(id)
  }, [])

  return (
    <section ref={sectionRef} className="relative flex h-[100svh] w-full items-center overflow-hidden">
      {/* Background slider with Ken Burns effect */}
      <motion.div style={{ y }} className="pointer-events-none absolute inset-0 z-0">
        {SLIDES.map((slide, i) => (
          <motion.div
            key={slide.src}
            initial={false}
            animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1.08 : 1 }}
            transition={{ opacity: { duration: 1.4, ease: 'easeInOut' }, scale: { duration: 6, ease: 'linear' } }}
            className="absolute inset-0"
          >
            {slide.type === 'video' ? (
              <video
                src={slide.src}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2000&auto=format&fit=crop"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 h-full w-full bg-cover bg-center" style={{ backgroundImage: `url(${slide.src})` }} />
            )}
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-obsidian/60" />
      </motion.div>

      <motion.div style={{ opacity }} className="container-lux relative z-10 flex flex-col items-center gap-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs uppercase tracking-[0.4em] text-champagne-light"
        >
          Mandrem, Goa
        </motion.span>

        <div className="reveal-mask">
          <motion.h1
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="text-5xl font-normal leading-[1.05] sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Where Stillness
          </motion.h1>
        </div>
        <div className="reveal-mask -mt-4">
          <motion.h1
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="font-serif-lux text-5xl italic leading-[1.05] text-champagne sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Meets Splendor
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="max-w-xl text-base text-ivory/70 sm:text-lg"
        >
          A cinematic sanctuary on India&rsquo;s western coast — 64 suites and villas,
          curated dining, and service built around presence, not performance.
        </motion.p>

        <FloatingBookingWidget />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-ivory/60"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  )
}
