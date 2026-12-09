import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, Check } from 'lucide-react'

export default function WhyStayWithUsModal({ isOpen, onClose, feature }) {
  if (!isOpen || !feature) return null

  const Icon = feature.icon

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-obsidian/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-ivory/10 pb-4 mb-4">
            <span className="text-xs uppercase tracking-widest text-champagne font-medium">Resort Privilege</span>
            <button onClick={onClose} className="rounded-full bg-mist p-1.5 text-ivory/70 hover:text-ivory">
              <X size={18} />
            </button>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-obsidian text-champagne border border-champagne/30 shrink-0">
              <Icon size={28} />
            </div>
            <div>
              <h3 className="font-display text-2xl text-ivory">{feature.title}</h3>
              <span className="text-xs text-champagne font-medium">Hotel Golden Pagoda Guarantee</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">{feature.extendedText || feature.text}</p>

          <div className="mt-6 pt-4 border-t border-ivory/10 flex justify-end">
            <button
              onClick={onClose}
              className="rounded-xl bg-champagne px-5 py-2 text-xs font-semibold uppercase tracking-widest text-obsidian"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
