import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ConciergeBell,
  UtensilsCrossed,
  Wine,
  Wifi,
  Car,
  ShieldCheck,
} from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { fadeUp, staggerContainer } from '../../animations/variants'

const GOLDEN_PAGODA_AMENITIES = [
  {
    id: 'room-service',
    category: 'Service',
    name: '24/7 Room Service',
    description:
      'Attentive in-room dining and personal housekeeping delivered around the clock for effortless comfort.',
    icon: ConciergeBell,
    highlights: ['In-Room Dining', 'Daily Housekeeping', '24×7 Hot Water'],
  },
  {
    id: 'all-day-dining',
    category: 'Dining',
    name: 'All-Day Dining',
    description:
      'Savor freshly prepared Himalayan, Bengali, and continental classics from morning breakfast through late dinner.',
    icon: UtensilsCrossed,
    highlights: ['Breakfast Buffet', 'Local Cuisine', 'Freshly Brewed Tea'],
  },
  {
    id: 'rooftop-bar',
    category: 'Dining',
    name: 'Rooftop Restaurant & Bar',
    description:
      'Dine above the lights of M.G. Marg with panoramic mountain views, signature cocktails, and warm evening ambiance.',
    icon: Wine,
    highlights: ['Mountain Views', 'Curated Spirits', 'Evening Lounge'],
  },
  {
    id: 'free-wifi',
    category: 'Connectivity',
    name: 'Free High-Speed Wi-Fi',
    description:
      'Complimentary fiber-grade wireless internet across all rooms, lounges, and dining spaces.',
    icon: Wifi,
    highlights: ['All Rooms', 'Workstation Ready', 'Seamless Streaming'],
  },
  {
    id: 'guest-parking',
    category: 'Convenience',
    name: 'In-House Parking & Travel Desk',
    description:
      'Dedicated guest parking and local concierge assistance for Sikkim permits, taxis, and guided excursions.',
    icon: Car,
    highlights: ['Guest Parking', 'Permit Support', 'Airport Transfers'],
  },
  {
    id: 'power-safety',
    category: 'Service',
    name: '24/7 Security & Power Backup',
    description:
      'Round-the-clock CCTV surveillance, uninterrupted power backup, and prime central M.G. Marg safety.',
    icon: ShieldCheck,
    highlights: ['100% Power Backup', '24/7 Front Desk', 'Prime M.G. Marg'],
  },
]

const FILTER_GROUPS = [
  { label: 'All', match: () => true },
  { label: 'Dining', match: (item) => item.category === 'Dining' },
  { label: 'Service', match: (item) => item.category === 'Service' },
  {
    label: 'Connectivity',
    match: (item) => item.category === 'Connectivity' || item.category === 'Convenience',
  },
]

export default function PremiumAmenitiesSection() {
  const [activeFilter, setActiveFilter] = useState('All')

  const currentGroup = FILTER_GROUPS.find((g) => g.label === activeFilter) || FILTER_GROUPS[0]
  const visibleAmenities = GOLDEN_PAGODA_AMENITIES.filter(currentGroup.match)

  return (
    <section className="container-lux py-10 sm:py-14 border-t border-ivory/10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
        <SectionHeading
          eyebrow="What We Offer"
          title="Premium Amenities"
          subtitle="Thoughtfully curated spaces and discreet round-the-clock services on M.G. Marg, Gangtok."
        />

        <div className="inline-flex max-w-full flex-wrap sm:flex-nowrap items-center gap-1 self-start lg:self-end rounded-2xl sm:rounded-full border border-ivory/10 bg-charcoal/80 p-1.5 backdrop-blur-md">
          {FILTER_GROUPS.map((group) => {
            const isActive = activeFilter === group.label
            return (
              <button
                key={group.label}
                type="button"
                onClick={() => setActiveFilter(group.label)}
                className={`relative whitespace-nowrap rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  isActive ? 'text-obsidian font-semibold' : 'text-ivory/70 hover:text-ivory'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="amenitiesFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-champagne shadow-md shadow-champagne/20"
                  />
                )}
                <span className="relative z-10">{group.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <motion.div
        layout
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {visibleAmenities.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.id}
                layout
                variants={fadeUp}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal/70 backdrop-blur-sm transition-colors duration-500 hover:border-champagne/40"
              >
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-champagne/30 bg-champagne/10 text-champagne transition-all duration-500 group-hover:scale-110 group-hover:bg-champagne group-hover:text-obsidian">
                        <Icon size={20} />
                      </div>

                      <div className="flex items-center gap-2 rounded-full border border-ivory/10 bg-obsidian/60 px-3 py-1">
                        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-champagne">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-ivory/30" />
                        <span className="text-[10px] uppercase tracking-wider text-ivory/75">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-2xl text-ivory transition-colors duration-300 group-hover:text-champagne">
                      {item.name}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ivory/65">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-ivory/10 flex flex-wrap gap-1.5">
                    {item.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full border border-ivory/10 bg-obsidian/60 px-2.5 py-1 text-[10px] tracking-wide text-ivory/75"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Subtle bottom accent bar */}
                <div className="h-0.5 w-0 bg-gradient-to-r from-champagne/80 via-champagne to-transparent transition-all duration-500 group-hover:w-full" />
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>

      <div className="mt-8 flex justify-center">
        <Link
          to="/facilities"
          className="group inline-flex items-center gap-2.5 rounded-full border border-champagne/40 bg-charcoal/80 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-all duration-300 hover:bg-champagne hover:text-obsidian"
        >
          <span>Explore All Facilities</span>
          <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
