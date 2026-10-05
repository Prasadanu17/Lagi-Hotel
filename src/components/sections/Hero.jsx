import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Compass, Sparkles, MoveHorizontal } from 'lucide-react'
import Button from '../ui/Button'

// Desktop frames from assets/image/hero/
const desktopFrameModules = import.meta.glob('../../assets/image/hero/*.png', {
  eager: true,
  import: 'default',
})

const DESKTOP_FRAME_URLS = Object.keys(desktopFrameModules).length > 0
  ? Object.keys(desktopFrameModules).sort().map((key) => desktopFrameModules[key])
  : Array.from({ length: 240 }, (_, i) => {
      const pad = String(i + 1).padStart(6, '0')
      return `/assets/image/hero/frame_${pad}.png`
    })

// Mobile frames from assets/image/mobilehero/
const mobileFrameModules = import.meta.glob('../../assets/image/mobilehero/*.png', {
  eager: true,
  import: 'default',
})

const MOBILE_FRAME_URLS = Object.keys(mobileFrameModules).length > 0
  ? Object.keys(mobileFrameModules).sort().map((key) => mobileFrameModules[key])
  : Array.from({ length: 240 }, (_, i) => {
      const pad = String(i + 1).padStart(6, '0')
      return `/assets/image/mobilehero/frame_${pad}.png`
    })

const TOTAL_FRAMES = 240

export default function Hero() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)

  // Track screen size (Mobile breakpoint: < 768px)
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < 768
  })

  // Loading state
  const [loadedCount, setLoadedCount] = useState(0)
  const [activeFrameDisplay, setActiveFrameDisplay] = useState(1)

  // Target and current frame for smooth lerp physics
  const targetFrameRef = useRef(0)
  const currentFrameRef = useRef(0)
  const desktopImagesRef = useRef(new Array(TOTAL_FRAMES))
  const mobileImagesRef = useRef(new Array(TOTAL_FRAMES))
  const animationFrameIdRef = useRef(null)
  const isPointerDownRef = useRef(false)
  const isMobileRef = useRef(isMobile)

  // Keep isMobileRef up to date
  useEffect(() => {
    isMobileRef.current = isMobile
  }, [isMobile])

  // Get active images pool based on current device mode
  const getActiveImages = useCallback(() => {
    return isMobileRef.current ? mobileImagesRef.current : desktopImagesRef.current
  }, [])

  // Draw a frame onto the canvas with object-fit: cover sizing
  const renderFrame = useCallback((frameIndex) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const activeImages = getActiveImages()
    const intIndex = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(frameIndex)))
    let img = activeImages[intIndex]

    // Fallback: If current frame isn't loaded, find closest loaded frame in active pool
    if (!img || !img.complete || img.naturalWidth === 0) {
      let nearest = null
      let minDiff = Infinity
      for (let i = 0; i < activeImages.length; i++) {
        const candidate = activeImages[i]
        if (candidate && candidate.complete && candidate.naturalWidth > 0) {
          const diff = Math.abs(i - intIndex)
          if (diff < minDiff) {
            minDiff = diff
            nearest = candidate
          }
        }
      }
      img = nearest

      // Secondary fallback: check other pool (desktop/mobile cross-fallback)
      if (!img) {
        const altPool = isMobileRef.current ? desktopImagesRef.current : mobileImagesRef.current
        for (let i = 0; i < altPool.length; i++) {
          if (altPool[i] && altPool[i].complete && altPool[i].naturalWidth > 0) {
            img = altPool[i]
            break
          }
        }
      }
    }

    if (!img) return

    const width = canvas.width
    const height = canvas.height

    ctx.clearRect(0, 0, width, height)

    // Calculate aspect-ratio cover math
    const imgWidth = img.naturalWidth
    const imgHeight = img.naturalHeight
    const scale = Math.max(width / imgWidth, height / imgHeight)
    const renderWidth = imgWidth * scale
    const renderHeight = imgHeight * scale
    const offsetX = (width - renderWidth) / 2
    const offsetY = (height - renderHeight) / 2

    ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight)
  }, [getActiveImages])

  // Handle canvas resizing for crisp high-DPI resolution
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rect = container.getBoundingClientRect()

    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    canvas.style.width = `${rect.width}px`
    canvas.style.height = `${rect.height}px`

    renderFrame(currentFrameRef.current)
  }, [renderFrame])

  // Detect mobile screen size & handle breakpoint switches
  useEffect(() => {
    const mql = window.matchMedia('(max-width: 767px)')
    const onChange = (e) => {
      setIsMobile(e.matches)
      handleResize()
    }

    setIsMobile(mql.matches)
    mql.addEventListener('change', onChange)
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      mql.removeEventListener('change', onChange)
      window.removeEventListener('resize', handleResize)
    }
  }, [handleResize])

  // Preloader: load active frames progressively with concurrency
  useEffect(() => {
    const activeUrls = isMobile ? MOBILE_FRAME_URLS : DESKTOP_FRAME_URLS
    const activePool = isMobile ? mobileImagesRef.current : desktopImagesRef.current
    let loaded = 0

    // Priority 1: Load frame 0 immediately
    const firstImg = new Image()
    firstImg.src = activeUrls[0]
    activePool[0] = firstImg
    firstImg.onload = () => {
      loaded += 1
      setLoadedCount(loaded)
      handleResize()
      renderFrame(currentFrameRef.current)
    }

    // Priority 2: Preload subsequent frames in controlled batches
    let queueIndex = 1
    const CONCURRENCY = 6

    const loadNext = () => {
      if (queueIndex >= TOTAL_FRAMES) return
      const idx = queueIndex++
      const img = new Image()
      img.src = activeUrls[idx]
      activePool[idx] = img

      const onDone = () => {
        loaded += 1
        setLoadedCount(loaded)
        loadNext()
      }

      img.onload = onDone
      img.onerror = onDone
    }

    for (let c = 0; c < CONCURRENCY; c++) {
      loadNext()
    }
  }, [isMobile, handleResize, renderFrame])

  // Smooth lerp animation loop for 60fps scrub response
  useEffect(() => {
    let lastRenderedFrame = -1

    const loop = () => {
      const target = targetFrameRef.current
      const current = currentFrameRef.current
      const diff = target - current

      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.18
        const rounded = Math.round(currentFrameRef.current)
        if (rounded !== lastRenderedFrame) {
          lastRenderedFrame = rounded
          renderFrame(currentFrameRef.current)
          setActiveFrameDisplay(rounded + 1)
        }
      }

      animationFrameIdRef.current = requestAnimationFrame(loop)
    }

    animationFrameIdRef.current = requestAnimationFrame(loop)
    return () => {
      if (animationFrameIdRef.current) cancelAnimationFrame(animationFrameIdRef.current)
    }
  }, [renderFrame])

  // Scrub frame position based on client coordinates (left-to-right)
  const updateScrub = useCallback((clientX) => {
    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const relativeX = clientX - rect.left
    const progress = Math.min(1, Math.max(0, relativeX / rect.width))

    targetFrameRef.current = progress * (TOTAL_FRAMES - 1)
  }, [])

  // Desktop Mouse Handlers
  const handleMouseMove = (e) => updateScrub(e.clientX)

  // Mobile Touch Handlers
  const handleTouchStart = (e) => {
    isPointerDownRef.current = true
    if (e.touches?.[0]) updateScrub(e.touches[0].clientX)
  }

  const handleTouchMove = (e) => {
    if (e.touches?.[0]) updateScrub(e.touches[0].clientX)
  }

  const handleTouchEnd = () => {
    isPointerDownRef.current = false
  }

  const loadPercentage = Math.round((loadedCount / TOTAL_FRAMES) * 100)

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[100svh] w-full overflow-hidden bg-obsidian select-none cursor-ew-resize touch-pan-y"
      aria-label="Interactive 3D Mountain Experience"
    >
      {/* Background Canvas (Renders mobile frames on mobile, desktop frames on desktop) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full object-cover z-0 pointer-events-none"
        style={{ filter: 'saturate(0.92) contrast(1.05)' }}
      />

      {/* Atmospheric Vignettes & Overlays for Text Readability */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-obsidian/90 via-obsidian/45 to-transparent z-1" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full sm:w-2/3 lg:w-1/2 bg-gradient-to-r from-obsidian/95 via-obsidian/60 to-transparent z-1" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent z-1" />

      {/* Hero Content (z-index: 10 on top) */}
      <div className="container-lux relative z-10 flex min-h-[100svh] w-full flex-col justify-between py-24 sm:py-28 lg:py-32 pointer-events-none">
        
        {/* Top Space / Badge */}
        <div className="pointer-events-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-champagne/30 bg-obsidian/75 px-4 py-1.5 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-champagne opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-champagne" />
            </span>
            <span className="text-[10px] sm:text-[11px] font-sans font-medium tracking-[0.26em] uppercase text-champagne-light">
              Hima Homestay · 1,830m Rinchenpong
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-obsidian/60 px-3.5 py-1 backdrop-blur-md text-[10px] uppercase tracking-[0.2em] text-ivory/70"
          >
            <MoveHorizontal size={14} className="text-champagne animate-pulse" />
            <span>Move cursor left ↔ right to scrub 3D sequence</span>
          </motion.div>
        </div>

        {/* Center Main Headline & Narrative */}
        <div className="max-w-2xl py-8 pointer-events-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.98] tracking-tight text-ivory font-light mb-6"
          >
            Sanctuary of <br />
            <span className="font-serif-lux italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-champagne-light via-champagne to-sand">
              Stillness & Stone
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="max-w-lg text-sm sm:text-base lg:text-lg leading-relaxed text-ivory/80 font-sans font-light mb-8"
          >
            Nestled in the high valleys of Western Sikkim. Step from stone-paved pine porches into the fireside hearth, 
            and greet the eternal snows of Mount Kanchenjunga from your panoramic window.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <Button
              to="/rooms"
              variant="primary"
              className="group relative overflow-hidden px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase rounded-full shadow-[0_10px_30px_rgba(201,162,77,0.3)] hover:shadow-[0_14px_40px_rgba(201,162,77,0.45)] transition-all duration-300"
            >
              Reserve Your Stay
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>

            <Button
              to="/explore/rinchenpong"
              variant="outline"
              className="group rounded-full border-ivory/30 px-7 py-4 text-xs font-medium tracking-[0.18em] uppercase text-ivory/90 hover:border-champagne hover:text-champagne backdrop-blur-sm transition-all duration-300"
            >
              <Compass size={15} className="mr-1 text-champagne/80 transition-transform duration-500 group-hover:rotate-45" />
              Explore Region
            </Button>
          </motion.div>
        </div>

        {/* Bottom Interactive HUD & Scrub Status */}
        <div className="pointer-events-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-6 border-t border-ivory/10">
          
          {/* Progress Bar & Frame Counter */}
          <div className="flex flex-col gap-1.5 w-full sm:max-w-xs">
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-ivory/60">
              <span className="text-champagne font-medium flex items-center gap-1.5">
                <Sparkles size={11} /> 3D Sequence ({isMobile ? 'Mobile' : 'Desktop'})
              </span>
              <span>
                {String(activeFrameDisplay).padStart(3, '0')} / {TOTAL_FRAMES}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-ivory/10 overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-champagne-light via-champagne to-terracotta rounded-full transition-all duration-75"
                style={{ width: `${(activeFrameDisplay / TOTAL_FRAMES) * 100}%` }}
              />
            </div>
          </div>

          {/* Quick Scene Markers */}
          <div className="flex items-center gap-2 sm:gap-3 text-[10px] tracking-wider text-ivory/50">
            <button
              onClick={() => { targetFrameRef.current = 0 }}
              className="px-2.5 py-1 rounded border border-ivory/10 hover:border-champagne hover:text-champagne transition-colors"
            >
              01 Lodge
            </button>
            <button
              onClick={() => { targetFrameRef.current = 95 }}
              className="px-2.5 py-1 rounded border border-ivory/10 hover:border-champagne hover:text-champagne transition-colors"
            >
              02 Hearth
            </button>
            <button
              onClick={() => { targetFrameRef.current = 180 }}
              className="px-2.5 py-1 rounded border border-ivory/10 hover:border-champagne hover:text-champagne transition-colors"
            >
              03 Suite
            </button>
            <button
              onClick={() => { targetFrameRef.current = 239 }}
              className="px-2.5 py-1 rounded border border-ivory/10 hover:border-champagne hover:text-champagne transition-colors"
            >
              04 Panorama
            </button>
          </div>

          {/* Caching Status */}
          {loadPercentage < 100 && (
            <div className="inline-flex items-center gap-2 text-[10px] text-ivory/40 uppercase tracking-widest">
              <span className="h-1 w-1 rounded-full bg-champagne animate-ping" />
              <span>Caching: {loadPercentage}%</span>
            </div>
          )}

        </div>

      </div>
    </section>
  )
}