import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Compass, Sparkles, MoveHorizontal, RotateCcw } from 'lucide-react'
import Button from '../ui/Button'

// Import all 240 frames using Vite's glob import
const frameModules = import.meta.glob('../../assets/image/hero/*.png', {
  eager: true,
  import: 'default',
})

// Sort frames deterministically (frame_000001.png -> frame_000240.png)
const FRAME_URLS = Object.keys(frameModules).length > 0
  ? Object.keys(frameModules).sort().map((key) => frameModules[key])
  : Array.from({ length: 240 }, (_, i) => {
      const pad = String(i + 1).padStart(6, '0')
      return `/assets/image/hero/frame_${pad}.png`
    })

const TOTAL_FRAMES = FRAME_URLS.length || 240

export default function Hero() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  
  // Loading & preloading state
  const [loadedCount, setLoadedCount] = useState(0)
  const [isInitialReady, setIsInitialReady] = useState(false)
  const [isInteracting, setIsInteracting] = useState(false)
  const [activeFrameDisplay, setActiveFrameDisplay] = useState(1)

  // Target and current frame for smooth lerp physics
  const targetFrameRef = useRef(0)
  const currentFrameRef = useRef(0)
  const imagesRef = useRef([])
  const animationFrameIdRef = useRef(null)
  const isPointerDownRef = useRef(false)

  // Draw a frame onto the canvas with object-fit: cover sizing
  const renderFrame = useCallback((frameIndex) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Find nearest loaded frame if current target isn't ready yet
    const intIndex = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(frameIndex)))
    let img = imagesRef.current[intIndex]
    
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Find nearest loaded frame
      let nearest = null
      let minDiff = Infinity
      for (let i = 0; i < imagesRef.current.length; i++) {
        const candidate = imagesRef.current[i]
        if (candidate && candidate.complete && candidate.naturalWidth > 0) {
          const diff = Math.abs(i - intIndex)
          if (diff < minDiff) {
            minDiff = diff
            nearest = candidate
          }
        }
      }
      img = nearest
    }

    if (!img) return

    const dpr = window.devicePixelRatio || 1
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
  }, [])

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

  // Preload frames with concurrency management & immediate priority for first frame
  useEffect(() => {
    const images = new Array(TOTAL_FRAMES)
    imagesRef.current = images
    let loaded = 0

    // Priority 1: Load frame 0 immediately so hero renders instantaneously
    const firstImg = new Image()
    firstImg.src = FRAME_URLS[0]
    images[0] = firstImg
    firstImg.onload = () => {
      loaded += 1
      setLoadedCount(loaded)
      setIsInitialReady(true)
      handleResize()
      renderFrame(0)
    }

    // Priority 2: Preload subsequent frames in batches to avoid choking network
    let queueIndex = 1
    const CONCURRENCY = 6

    const loadNext = () => {
      if (queueIndex >= TOTAL_FRAMES) return
      const idx = queueIndex++
      const img = new Image()
      img.src = FRAME_URLS[idx]
      images[idx] = img

      const onDone = () => {
        loaded += 1
        setLoadedCount(loaded)
        if (loaded >= 12 && !isInitialReady) {
          setIsInitialReady(true)
        }
        loadNext()
      }

      img.onload = onDone
      img.onerror = onDone
    }

    for (let c = 0; c < CONCURRENCY; c++) {
      loadNext()
    }

    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [handleResize, renderFrame, isInitialReady])

  // Smooth lerp animation loop for 60fps scrub response
  useEffect(() => {
    let lastRenderedFrame = -1

    const loop = () => {
      // Smooth linear interpolation (lerp) toward target frame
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
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current)
      }
    }
  }, [renderFrame])

  // Scrub frame position based on client coordinates (left-to-right)
  const updateScrub = useCallback((clientX) => {
    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    // Compute progress across width (0.0 to 1.0)
    const relativeX = clientX - rect.left
    const progress = Math.min(1, Math.max(0, relativeX / rect.width))
    
    // Map to frame index
    targetFrameRef.current = progress * (TOTAL_FRAMES - 1)
    setIsInteracting(true)
  }, [])

  // Mouse event listeners
  const handleMouseMove = (e) => {
    updateScrub(e.clientX)
  }

  const handleMouseEnter = () => {
    setIsInteracting(true)
  }

  const handleMouseLeave = () => {
    setIsInteracting(false)
  }

  // Touch event listeners for mobile devices
  const handleTouchStart = (e) => {
    isPointerDownRef.current = true
    setIsInteracting(true)
    if (e.touches && e.touches[0]) {
      updateScrub(e.touches[0].clientX)
    }
  }

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      updateScrub(e.touches[0].clientX)
    }
  }

  const handleTouchEnd = () => {
    isPointerDownRef.current = false
    setIsInteracting(false)
  }

  // Loading progress percentage
  const loadPercentage = Math.round((loadedCount / TOTAL_FRAMES) * 100)

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[100svh] w-full overflow-hidden bg-obsidian select-none cursor-ew-resize"
      aria-label="Interactive 3D Mountain Experience"
    >
      {/* ================= CANVAS BACKGROUND ================= */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full object-cover z-0 pointer-events-none"
        style={{ filter: 'saturate(0.92) contrast(1.05)' }}
      />

      {/* ================= LUXURY DARK GRADIENT OVERLAYS FOR READABILITY ================= */}
      {/* Top vignette for clean navigation integration */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-obsidian/90 via-obsidian/45 to-transparent z-1" />

      {/* Left editorial shadow to make typography pop */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full sm:w-2/3 lg:w-1/2 bg-gradient-to-r from-obsidian/95 via-obsidian/60 to-transparent z-1" />

      {/* Bottom atmospheric vignette */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent z-1" />

      {/* Radial soft glow focus */}
      <div
        className="pointer-events-none absolute inset-0 z-1 opacity-40 mix-blend-soft-light"
        style={{
          background: 'radial-gradient(circle at 35% 50%, rgba(201, 162, 77, 0.25) 0%, transparent 60%)',
        }}
      />

      {/* ================= EDITORIAL HERO CONTENT (Z-10 ON TOP) ================= */}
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

          {/* Interactive Scrub Guide Pill */}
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
          
          {/* Frame Sequence Progress Bar */}
          <div className="flex flex-col gap-1.5 w-full sm:max-w-xs">
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-ivory/60">
              <span className="text-champagne font-medium flex items-center gap-1.5">
                <Sparkles size={11} /> 3D Cinematic Sequence
              </span>
              <span>
                {String(activeFrameDisplay).padStart(3, '0')} / {TOTAL_FRAMES}
              </span>
            </div>
            {/* Visual scrub bar */}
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
              onClick={() => {
                targetFrameRef.current = 0
              }}
              className="px-2 py-1 rounded border border-ivory/10 hover:border-champagne hover:text-champagne transition-colors"
            >
              01 Lodge
            </button>
            <button
              onClick={() => {
                targetFrameRef.current = 95
              }}
              className="px-2 py-1 rounded border border-ivory/10 hover:border-champagne hover:text-champagne transition-colors"
            >
              02 Hearth
            </button>
            <button
              onClick={() => {
                targetFrameRef.current = 180
              }}
              className="px-2 py-1 rounded border border-ivory/10 hover:border-champagne hover:text-champagne transition-colors"
            >
              03 Suite
            </button>
            <button
              onClick={() => {
                targetFrameRef.current = 239
              }}
              className="px-2 py-1 rounded border border-ivory/10 hover:border-champagne hover:text-champagne transition-colors"
            >
              04 Panorama
            </button>
          </div>

          {/* Preload Status Indicator (only shown while loading) */}
          {loadPercentage < 100 && (
            <div className="inline-flex items-center gap-2 text-[10px] text-ivory/40 uppercase tracking-widest">
              <span className="h-1 w-1 rounded-full bg-champagne animate-ping" />
              <span>Caching frames: {loadPercentage}%</span>
            </div>
          )}

        </div>

      </div>
    </section>
  )
}