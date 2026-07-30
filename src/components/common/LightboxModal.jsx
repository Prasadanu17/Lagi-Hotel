import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function LightboxModal({ isOpen, images, activeIndex, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose, onPrev, onNext])

  if (!isOpen || !images || images.length === 0) return null

  const currentImage = images[activeIndex]

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-obsidian/95 backdrop-blur-xl"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative z-10 max-h-[90vh] max-w-5xl overflow-hidden flex flex-col items-center justify-center"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-obsidian/80 text-ivory border border-ivory/20 hover:bg-champagne hover:text-obsidian transition-colors"
          >
            <X size={20} />
          </button>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={onPrev}
                className="absolute left-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-obsidian/80 text-ivory border border-ivory/20 hover:bg-champagne hover:text-obsidian transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={onNext}
                className="absolute right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-obsidian/80 text-ivory border border-ivory/20 hover:bg-champagne hover:text-obsidian transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          {/* Main Image */}
          <img
            src={typeof currentImage === 'string' ? currentImage : currentImage.src}
            alt={currentImage.alt || 'Gallery detail'}
            className="max-h-[80vh] max-w-full rounded-2xl object-contain shadow-2xl"
          />

          {/* Counter / Caption */}
          <div className="mt-4 flex items-center gap-3 text-xs uppercase tracking-widest text-champagne">
            <span>
              {activeIndex + 1} / {images.length}
            </span>
            {currentImage.category && (
              <>
                <span>•</span>
                <span className="text-ivory/70">{currentImage.category}</span>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
