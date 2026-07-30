import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Check, Calendar, Tag, ArrowRight } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import LazyImage from '../components/ui/LazyImage'
import BookingFormModal from '../components/booking/BookingFormModal'
import { OFFERS } from '../data/offers'
import { fadeUp, staggerContainer } from '../animations/variants'

export default function Offers() {
  const [selectedOffer, setSelectedOffer] = useState(null)
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  const handleBookOffer = (offer) => {
    setSelectedOffer(offer)
    setIsBookingOpen(true)
  }

  return (
    <PageTransition>
      <Helmet>
        <title>Offers & Packages — Lagi Hotel</title>
        <meta
          name="description"
          content="Explore exclusive luxury packages at Lagi Hotel: Early Bird Escapes, Romance Sanctuaries, and Extended Stay deals."
        />
      </Helmet>

      {/* Header */}
      <section className="container-lux pt-36 pb-16 sm:pt-44 sm:pb-20 text-center">
        <SectionHeading
          eyebrow="Special Curations"
          title="Offers & Escape Packages"
          subtitle="Designed for romantic retreats, wellness journeys, and extended coastal stays."
          align="center"
        />
      </section>

      {/* Packages Grid */}
      <section className="container-lux pb-28">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerContainer(0.12)}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {OFFERS.map((offer) => (
            <motion.div
              key={offer.id}
              variants={fadeUp}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8"
            >
              <div>
                <div className="relative h-64 w-full overflow-hidden rounded-2xl mb-6">
                  <LazyImage
                    src={offer.image}
                    alt={offer.title}
                    className="h-full w-full object-cover"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 right-4 rounded-full bg-champagne px-4 py-1.5 text-xs font-semibold text-obsidian shadow-lg">
                    {offer.discount}
                  </span>
                  <span className="absolute bottom-4 left-4 rounded-full bg-obsidian/80 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-wider text-champagne border border-champagne/20">
                    {offer.validity}
                  </span>
                </div>

                <span className="text-xs uppercase tracking-widest text-champagne font-medium">{offer.tagline}</span>
                <h3 className="font-display text-3xl text-ivory mt-1">{offer.title}</h3>
                <p className="mt-3 text-xs sm:text-sm text-ivory/70 leading-relaxed">{offer.description}</p>

                <div className="mt-6 pt-4 border-t border-ivory/10">
                  <h4 className="text-xs uppercase tracking-wider text-champagne font-semibold mb-3">Package Inclusions</h4>
                  <div className="flex flex-col gap-2">
                    {offer.inclusions.map((inc, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-ivory">
                        <Check size={14} className="text-champagne shrink-0" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-ivory/10 flex items-center justify-between">
                <span className="text-[11px] text-ivory/40 max-w-xs">{offer.terms}</span>
                <button
                  onClick={() => handleBookOffer(offer)}
                  className="inline-flex items-center gap-2 rounded-xl bg-champagne px-5 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian shadow-md hover:bg-champagne-light transition-colors"
                >
                  <span>Book Package</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Booking Modal */}
      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedRoom={selectedOffer ? { name: `Package: ${selectedOffer.title}` } : null}
      />
    </PageTransition>
  )
}
