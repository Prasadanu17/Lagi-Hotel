import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROOMS } from '../../data/rooms'

export default function RoomRecommenderModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState({
    guests: 2,
    style: 'luxury', // luxury, wellness, family, romantic
    balcony: true,
    budget: 'mid', // mid, premium, ultimate
  })
  const [recommendation, setRecommendation] = useState(null)

  if (!isOpen) return null

  const handleRecommend = () => {
    let matched = ROOMS[0]
    if (answers.guests >= 4 || answers.budget === 'ultimate') {
      matched = ROOMS.find((r) => r.slug === 'penthouse-residence') || ROOMS[4]
    } else if (answers.guests >= 3 || answers.style === 'romantic') {
      matched = ROOMS.find((r) => r.slug === 'lagi-pool-villa') || ROOMS[3]
    } else if (answers.style === 'wellness') {
      matched = ROOMS.find((r) => r.slug === 'garden-wellness-villa') || ROOMS[5]
    } else if (answers.budget === 'premium') {
      matched = ROOMS.find((r) => r.slug === 'ocean-view-room') || ROOMS[1]
    } else {
      matched = ROOMS.find((r) => r.slug === 'deluxe-coastal-room') || ROOMS[0]
    }

    setRecommendation(matched)
    setStep(3)
  }

  const resetQuiz = () => {
    setStep(1)
    setRecommendation(null)
  }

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

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8 shadow-2xl shadow-black/80"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-champagne" />
              <h3 className="font-display text-xl text-ivory">Find Your Perfect Room</h3>
            </div>
            <button onClick={onClose} className="rounded-full bg-mist p-1.5 text-ivory/70 hover:text-ivory">
              <X size={18} />
            </button>
          </div>

          {step === 1 && (
            <div className="mt-6 flex flex-col gap-5">
              <div>
                <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
                  1. How many guests will be staying?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3, 4, 6].map((num) => (
                    <button
                      key={num}
                      onClick={() => setAnswers((prev) => ({ ...prev, guests: num }))}
                      className={`rounded-xl py-2.5 text-xs font-medium transition-colors ${
                        answers.guests === num
                          ? 'bg-champagne text-obsidian font-semibold'
                          : 'border border-ivory/15 bg-obsidian text-ivory'
                      }`}
                    >
                      {num === 6 ? '6+ Guests' : `${num} Guest${num > 1 ? 's' : ''}`}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
                  2. What style of stay are you seeking?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'romantic', label: 'Couples / Romance' },
                    { id: 'wellness', label: 'Wellness & Spa' },
                    { id: 'luxury', label: 'Classic Coastal Luxury' },
                    { id: 'family', label: 'Family Sanctuary' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setAnswers((prev) => ({ ...prev, style: st.id }))}
                      className={`rounded-xl px-3 py-2.5 text-xs text-left font-medium transition-colors ${
                        answers.style === st.id
                          ? 'bg-champagne text-obsidian font-semibold'
                          : 'border border-ivory/15 bg-obsidian text-ivory'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-champagne py-3 text-xs uppercase tracking-widest font-semibold text-obsidian"
              >
                <span>Next Preference</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="mt-6 flex flex-col gap-5">
              <div>
                <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
                  3. Select your target price expectation
                </label>
                <div className="flex flex-col gap-2">
                  {[
                    { id: 'mid', label: 'Deluxe Comfort (₹14,000 – ₹25,000 / night)' },
                    { id: 'premium', label: 'Luxury Suites (₹25,000 – ₹50,000 / night)' },
                    { id: 'ultimate', label: 'Private Villa & Penthouse (₹50,000+ / night)' },
                  ].map((b) => (
                    <button
                      key={b.id}
                      onClick={() => setAnswers((prev) => ({ ...prev, budget: b.id }))}
                      className={`rounded-xl px-4 py-3 text-xs text-left font-medium transition-colors ${
                        answers.budget === b.id
                          ? 'bg-champagne text-obsidian font-semibold'
                          : 'border border-ivory/15 bg-obsidian text-ivory'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setStep(1)}
                  className="w-1/3 rounded-xl border border-ivory/15 bg-obsidian py-3 text-xs text-ivory"
                >
                  Back
                </button>
                <button
                  onClick={handleRecommend}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-champagne py-3 text-xs uppercase tracking-widest font-semibold text-obsidian"
                >
                  <Sparkles size={14} />
                  <span>Get Recommendation</span>
                </button>
              </div>
            </div>
          )}

          {step === 3 && recommendation && (
            <div className="mt-6 flex flex-col gap-4 text-center">
              <div className="inline-flex items-center gap-1.5 justify-center text-xs uppercase tracking-widest text-emerald-400 font-medium">
                <CheckCircle2 size={16} /> Recommended Match for You
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-champagne/30 bg-obsidian p-4 text-left">
                <img
                  src={recommendation.image}
                  alt={recommendation.name}
                  className="h-44 w-full rounded-xl object-cover"
                />
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-champagne">{recommendation.type}</span>
                  <span className="font-display text-lg text-champagne">{recommendation.price} / night</span>
                </div>
                <h4 className="font-display text-2xl text-ivory mt-1">{recommendation.name}</h4>
                <p className="text-xs text-ivory/65 mt-2 leading-relaxed">{recommendation.description}</p>
                <p className="mt-3 text-[11px] text-champagne-light bg-champagne/10 p-2.5 rounded-xl border border-champagne/20">
                  💡 <strong>Why this matches:</strong> Accommodates your {answers.guests} guest request with {recommendation.bedType}, matching your preference for {answers.style} style and {recommendation.size} spacious layout.
                </p>
              </div>

              <div className="flex gap-2 mt-2">
                <button
                  onClick={resetQuiz}
                  className="w-1/3 rounded-xl border border-ivory/15 bg-obsidian py-3 text-xs text-ivory"
                >
                  Retake Quiz
                </button>
                <Link
                  to={`/rooms/${recommendation.slug}`}
                  onClick={onClose}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-champagne py-3 text-xs uppercase tracking-widest font-semibold text-obsidian"
                >
                  <span>View Details & Reserve</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
