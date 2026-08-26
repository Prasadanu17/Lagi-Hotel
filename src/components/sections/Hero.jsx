import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Button from '../ui/Button'
import sliderVideo from '../../assets/video/slider.mp4'

gsap.registerPlugin(ScrollTrigger)

const SLIDES = [
  {
    type: 'video',
    src: sliderVideo,
    label: 'ARRIVAL',
    title: ['EXPERIENCE', 'THE UNEXPECTED'],
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2000&auto=format&fit=crop',
    label: 'STAY',
    title: ['STAY', 'IN STILLNESS'],
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=2000&auto=format&fit=crop',
    label: 'EXPLORE',
    title: ['DISCOVER', 'SIKKIM'],
  },
]

function ParallaxLayer({ smoothX, smoothY, index, slide }) {
  const x = useTransform(smoothX, [-1, 1], [`${-4 - index * 3}px`, `${4 + index * 3}px`])
  const y = useTransform(smoothY, [-1, 1], [`${-2 - index * 2}px`, `${2 + index * 2}px`])

  return (
    <motion.div style={{ x, y }} className="absolute inset-[-2%]">
      {slide.type === 'video' ? (
        <video
          src={slide.src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Cinematic view of the hotel"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.src})` }} />
      )}
    </motion.div>
  )
}

export default function Hero() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef(null)
  const mediaRef = useRef(null)
  const reducedMotion = useRef(false)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 22, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 22, mass: 0.6 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.3])
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.72], ['0%', '-10%'])

  useEffect(() => {
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion.current) return undefined
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length)
    }, 7000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (reducedMotion.current) return undefined
    const handlePointerMove = (event) => {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 2)
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [pointerX, pointerY])

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.to(mediaRef.current, {
        '--hero-scroll-depth': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
    }, sectionRef)
    return () => context.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="cinematic-hero relative flex min-h-svh w-full items-center overflow-hidden"
    >
      <motion.div
        ref={mediaRef}
        style={{ scale: sceneScale, y: sceneY }}
        className="cinematic-hero__media pointer-events-none absolute inset-0 z-0"
      >
        {SLIDES.map((slide, index) => (
          <motion.div
            key={slide.src}
            initial={false}
            animate={{
              opacity: active === index ? 1 : 0,
              scale: active === index ? 1 : 1.06,
            }}
            transition={{
              opacity: { duration: 1.8, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 7, ease: [0.16, 1, 0.3, 1] },
            }}
            className="cinematic-hero__scene absolute inset-0"
          >
            <ParallaxLayer smoothX={smoothX} smoothY={smoothY} index={index} slide={slide} />
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,12,0.7)_0%,rgba(10,14,12,0.08)_42%,rgba(10,14,12,0.88)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,14,12,0.6),transparent_45%,rgba(10,14,12,0.35))]" />
      </motion.div>

      <motion.div
        style={{ opacity: contentOpacity, y: contentY, x: useTransform(smoothX, [-1, 1], ['-3px', '3px']) }}
        className="container-lux relative z-10 flex w-full flex-col items-center gap-5 pb-16 pt-20 text-center sm:gap-7 sm:pb-8 sm:pt-24"
      >
        <motion.span initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1, delay: 0.35 }} className="text-[10px] uppercase tracking-[0.42em] text-champagne-light sm:text-xs">
          {SLIDES[active].label} / RINCHENPONG, SIKKIM
        </motion.span>
        <div className="overflow-hidden">
          <motion.h1 key={active} initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }} className="max-w-5xl text-5xl leading-[0.9] sm:text-7xl md:text-8xl lg:text-[9.5rem]">
            {SLIDES[active].title[0]}<br /><span className="font-serif-lux italic text-champagne">{SLIDES[active].title[1]}</span>
          </motion.h1>
        </div>
        <motion.p initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, delay: 0.75 }} className="max-w-md text-sm leading-relaxed text-ivory/80 sm:text-base">
          A refined mountain retreat shaped by nature, quiet mornings, and the roads that lead deeper into Sikkim.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1 }}>
          <Button to="/contact" variant="outline" className="group rounded-none border-ivory/50 px-7 py-3.5 text-[11px] tracking-[0.22em] hover:bg-ivory hover:text-obsidian">
            Discover hotel <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 right-6 z-10 flex items-center gap-3 sm:right-12" aria-label="Hero scene progress">
        <span className="text-xs tracking-[0.25em] text-champagne">0{active + 1}</span><span className="text-xs text-ivory/50">/ 03</span>
        {SLIDES.map((slide, index) => (
          <span
            key={slide.src}
            className={`h-px transition-all duration-700 ${active === index ? 'w-8 bg-champagne' : 'w-3 bg-ivory/40'}`}
          />
        ))}
      </div>
      <div className="absolute bottom-7 left-6 z-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-ivory/65 sm:left-12">
        <span className="hero-scroll-line" aria-hidden="true" /><span>Scroll to enter</span><ChevronDown size={14} />
      </div>
    </section>
  )
}