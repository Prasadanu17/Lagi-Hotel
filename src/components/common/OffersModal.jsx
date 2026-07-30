import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Calendar, ArrowRight } from 'lucide-react'

export default function OffersModal({ isOpen, onClose, offer, onBookOffer }) {
  if (!isOpen || !offer) return null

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
          className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-ivory/10 pb-4 mb-4">
            <span className="text-xs uppercase tracking-widest text-champagne font-medium">
              {offer.tagline}
            </span>
            <button onClick={onClose} className="rounded-full bg-mist p-1.5 text-ivory/70 hover:text-ivory">
              <X size={18} />
            </button>
          </div>

          <div className="relative h-56 w-full overflow-hidden rounded-2xl mb-4">
            <img src={offer.image} alt={offer.title} className="h-full w-full object-cover" />
            <span className="absolute top-3 right-3 rounded-full bg-champagne px-3.5 py-1 text-xs font-semibold text-obsidian shadow-md">
              {offer.discount}
            </span>
          </div>

          <h3 className="font-display text-3xl text-ivory">{offer.title}</h3>
          <p className="mt-2 text-xs sm:text-sm text-ivory/75 leading-relaxed">{offer.description}</p>

          <div className="mt-6 pt-4 border-t border-ivory/10">
            <h4 className="text-xs uppercase tracking-wider text-champagne font-semibold mb-3">Included Benefits</h4>
            <div className="flex flex-col gap-2">
              {offer.inclusions.map((inc, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-ivory">
                  <Check size={14} className="text-champagne shrink-0" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-ivory/10 flex items-center justify-between">
            <span className="text-[11px] text-ivory/40">{offer.validity}</span>
            <button
              onClick={() => {
                onClose()
                if (onBookOffer) onBookOffer(offer)
              }}
              className="flex items-center gap-2 rounded-xl bg-champagne px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-obsidian shadow-md hover:bg-champagne-light transition-all"
            >
              <Calendar size={14} /> Book Package
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
