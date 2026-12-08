import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp, ArrowDown, Phone, MessageCircle } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToBottom = () => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })
  }

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`
  const telUrl = `tel:${siteConfig.phone.replace(/\s+/g, '')}`

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-center gap-2.5">
      {/* Scroll To Top / Bottom Controls */}
      <div className="flex flex-col gap-1.5 rounded-full border border-ivory/15 bg-charcoal/90 p-1.5 backdrop-blur-md shadow-xl shadow-black/50">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              aria-label="Scroll to top"
              title="Back to Top"
              className="flex h-9 w-9 items-center justify-center rounded-full text-champagne transition-colors hover:bg-champagne hover:text-obsidian"
            >
              <ArrowUp size={16} />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={scrollToBottom}
          aria-label="Scroll to bottom"
          title="Go to Bottom"
          className="flex h-9 w-9 items-center justify-center rounded-full text-ivory/75 transition-colors hover:bg-champagne hover:text-obsidian"
        >
          <ArrowDown size={16} />
        </button>
      </div>

      {/* Direct Call Button */}
      <motion.a
        href={telUrl}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Call Concierge"
        title={`Call ${siteConfig.phoneFormatted}`}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/40 bg-charcoal/95 text-champagne shadow-xl shadow-black/50 backdrop-blur-md transition-colors hover:bg-champagne hover:text-obsidian"
      >
        <Phone size={18} />
      </motion.a>

      {/* WhatsApp Quick Chat Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-950/60 transition-colors hover:bg-emerald-400"
      >
        <MessageCircle size={22} />
      </motion.a>
    </div>
  )
}
