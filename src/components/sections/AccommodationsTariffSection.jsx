import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  Check,
  ArrowRight,
  UtensilsCrossed,
  Car,
  Users,
  Mountain,
  Coffee,
  Utensils,
  BedDouble,
} from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { fadeUp, staggerContainer } from '../../animations/variants'

const MEAL_PLANS = [
  { code: 'EP', label: 'Room Only', short: 'EP' },
  { code: 'CP', label: 'Room + Breakfast', short: 'CP' },
  { code: 'MAP', label: 'Room + Breakfast + Dinner', short: 'MAP' },
  { code: 'AP', label: 'Room + All Meals', short: 'AP' },
]

const ROOM_TIERS = [
  {
    id: 'super-deluxe',
    badge: 'Best Value',
    eyebrow: 'Premium Himalayan Views',
    name: 'Super Deluxe Room',
    description:
      'Spacious and elegantly designed rooms with scenic greenery views. Equipped with modern amenities including free Wi-Fi for a comfortable and premium stay.',
    features: [
      'Greenery Views',
      'Free Wi-Fi',
      'Premium Furnishing',
      'Attached Washroom',
      'Tea/Coffee Maker',
    ],
    prices: { EP: 2000, CP: 2200, MAP: 2500, AP: 2800 },
    featured: true,
  },
  {
    id: 'deluxe',
    badge: null,
    eyebrow: 'Comfortable Nature Retreat',
    name: 'Deluxe Room',
    description:
      'Cozy and well-furnished rooms offering a pleasant view of nature. Ideal for guests seeking comfort with all essential facilities, including free Wi-Fi.',
    features: [
      'Nature Views',
      'Free Wi-Fi',
      'Well-Furnished',
      'Attached Washroom',
      'Housekeeping',
    ],
    prices: { EP: 1800, CP: 2000, MAP: 2300, AP: 2600 },
    featured: false,
  },
  {
    id: 'standard',
    badge: 'Most Affordable',
    eyebrow: 'Smart & Budget-Friendly',
    name: 'Standard Room',
    description:
      'Comfortable and budget-friendly rooms designed to meet all basic needs of guests, including free Wi-Fi.',
    features: [
      'Free Wi-Fi',
      'Attached Washroom',
      'Daily Housekeeping',
      '24×7 Hot Water',
      'Power Backup',
    ],
    prices: { EP: 1500, CP: 1700, MAP: 2000, AP: 2300 },
    featured: false,
  },
]

const TARIFF_ROWS = [
  { category: 'Super Deluxe Room', prices: { EP: 2000, CP: 2200, MAP: 2500, AP: 2800 } },
  { category: 'Deluxe Room', prices: { EP: 1800, CP: 2000, MAP: 2300, AP: 2600 } },
  { category: 'Standard Room', prices: { EP: 1500, CP: 1700, MAP: 2000, AP: 2300 } },
  { category: 'Extra Bed', prices: { EP: 500, CP: 700, MAP: 1000, AP: 1300 }, isExtra: true },
]

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export default function AccommodationsTariffSection() {
  const [selectedPlan, setSelectedPlan] = useState('CP')

  return (
    <section className="container-lux py-20 sm:py-28 border-t border-ivory/10 flex flex-col gap-20">
      {/* 1. Meal Plan Selector + Accommodations */}
      <div>
        <div className="flex flex-col items-center text-center mb-10">
          <SectionHeading
            align="center"
            eyebrow="Accommodations"
            title="Choose Your Perfect Room"
            subtitle="Select a meal plan below to preview live nightly tariffs across our Himalayan room categories."
          />

          {/* Interactive Meal Plan Selector */}
          <div className="mt-8 w-full max-w-4xl rounded-2xl border border-ivory/10 bg-charcoal/70 p-4 sm:p-5 backdrop-blur-sm">
            <div className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.25em] text-champagne mb-4">
              <Coffee size={13} />
              <span>Select Meal Plan</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {MEAL_PLANS.map((plan) => {
                const isActive = selectedPlan === plan.code
                return (
                  <button
                    key={plan.code}
                    type="button"
                    onClick={() => setSelectedPlan(plan.code)}
                    className={`relative flex flex-col items-center justify-center rounded-xl px-4 py-3 text-center transition-colors duration-300 ${
                      isActive
                        ? 'text-obsidian'
                        : 'border border-ivory/10 bg-obsidian/50 text-ivory/80 hover:border-champagne/40 hover:text-ivory'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="mealPlanActivePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-champagne shadow-lg shadow-champagne/15"
                      />
                    )}
                    <span className="relative z-10 font-display text-base font-semibold tracking-wide">
                      {plan.code}
                    </span>
                    <span
                      className={`relative z-10 text-[11px] mt-0.5 ${
                        isActive ? 'text-obsidian/85 font-medium' : 'text-ivory/60'
                      }`}
                    >
                      {plan.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Room Cards */}
        <motion.div
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {ROOM_TIERS.map((room) => {
            const nightlyRate = room.prices[selectedPlan]
            return (
              <motion.article
                key={room.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative flex flex-col justify-between rounded-3xl border p-7 transition-colors duration-500 ${
                  room.featured
                    ? 'border-champagne/50 bg-gradient-to-b from-champagne/10 via-charcoal/90 to-charcoal shadow-xl shadow-black/40'
                    : 'border-ivory/10 bg-charcoal/70 hover:border-champagne/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-champagne font-medium">
                      {room.eyebrow}
                    </span>
                    {room.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-champagne/15 border border-champagne/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-champagne">
                        <Sparkles size={11} />
                        {room.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <BedDouble size={20} className="text-champagne shrink-0" />
                    <h3 className="font-display text-2xl sm:text-3xl text-ivory">{room.name}</h3>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-ivory/70">{room.description}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {room.features.map((feat) => (
                      <span
                        key={feat}
                        className="inline-flex items-center gap-1 rounded-full border border-ivory/10 bg-obsidian/60 px-2.5 py-1 text-[11px] text-ivory/80"
                      >
                        <Check size={11} className="text-champagne" />
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-ivory/10 flex flex-col gap-4">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-ivory/50 block">
                        {selectedPlan} Plan
                      </span>
                      <motion.div
                        key={`${room.id}-${selectedPlan}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex items-baseline gap-1 mt-0.5"
                      >
                        <span className="font-display text-3xl text-champagne">
                          {formatINR(nightlyRate)}
                        </span>
                        <span className="text-xs text-ivory/55">/night</span>
                      </motion.div>
                    </div>
                  </div>

                  <Link
                    to={`/book?roomType=${encodeURIComponent(room.name)}`}
                    className={`flex items-center justify-center gap-2 rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
                      room.featured
                        ? 'bg-champagne text-obsidian hover:bg-champagne-light'
                        : 'border border-champagne/40 bg-obsidian/70 text-champagne hover:bg-champagne hover:text-obsidian'
                    }`}
                  >
                    <span>Book This Room</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>

      {/* 2. Pricing — Full Tariff Details */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="flex flex-col items-center text-center mb-10">
          <SectionHeading
            align="center"
            eyebrow="Pricing"
            title="Full Tariff Details"
            subtitle="All prices in INR per room per night."
          />
        </div>

        <div className="overflow-x-auto rounded-3xl border border-ivory/10 bg-charcoal/70 backdrop-blur-sm">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ivory/10 bg-obsidian/60">
                <th className="px-6 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory/70">
                  Category
                </th>
                {MEAL_PLANS.map((plan) => {
                  const isActive = selectedPlan === plan.code
                  return (
                    <th
                      key={plan.code}
                      onClick={() => setSelectedPlan(plan.code)}
                      className={`cursor-pointer px-6 py-5 transition-colors ${
                        isActive ? 'bg-champagne/15 text-champagne' : 'text-ivory/80 hover:text-champagne'
                      }`}
                    >
                      <div className="font-display text-lg">{plan.code}</div>
                      <div className="text-[11px] font-normal text-ivory/55">{plan.label}</div>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory/10">
              {TARIFF_ROWS.map((row) => (
                <tr
                  key={row.category}
                  className={`transition-colors hover:bg-ivory/[0.03] ${
                    row.isExtra ? 'bg-obsidian/30' : ''
                  }`}
                >
                  <td className="px-6 py-4 font-display text-base sm:text-lg text-ivory">
                    {row.category}
                  </td>
                  {MEAL_PLANS.map((plan) => {
                    const isActive = selectedPlan === plan.code
                    return (
                      <td
                        key={plan.code}
                        className={`px-6 py-4 text-sm font-medium transition-colors ${
                          isActive ? 'bg-champagne/10 text-champagne font-semibold' : 'text-ivory/80'
                        }`}
                      >
                        {formatINR(row.prices[plan.code])}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-center text-xs text-ivory/50">
          * Prices are indicative and may vary. Please{' '}
          <Link to="/contact" className="text-champagne hover:underline">
            contact us
          </Link>{' '}
          for exact rates and availability.
        </p>
      </motion.div>

      {/* 3. Facilities — Dining & Parking */}
      <div>
        <div className="flex flex-col items-center text-center mb-10">
          <SectionHeading
            align="center"
            eyebrow="Facilities"
            title="Dining & Parking"
          />
        </div>

        <motion.div
          variants={staggerContainer(0.12, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <motion.div
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="group rounded-3xl border border-ivory/10 bg-charcoal/70 p-8 transition-colors duration-500 hover:border-champagne/40"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-champagne/30 bg-champagne/10 text-champagne transition-colors duration-300 group-hover:bg-champagne group-hover:text-obsidian">
                <UtensilsCrossed size={22} />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/10 bg-obsidian/60 px-3 py-1 text-[11px] text-ivory/75">
                <Users size={12} className="text-champagne" />
                ~30 Guests Seating
              </span>
            </div>
            <h3 className="font-display text-2xl text-ivory group-hover:text-champagne transition-colors">
              Dining Hall
            </h3>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ivory/70">
              An elegant dining space with a seating capacity of around 30 guests, serving delicious Bengali and local cuisines for an authentic culinary experience.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-ivory/10 bg-obsidian/50 px-3 py-1 text-[11px] text-ivory/75">
                <Utensils size={11} className="text-champagne" />
                Bengali & Local Cuisine
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="group rounded-3xl border border-ivory/10 bg-charcoal/70 p-8 transition-colors duration-500 hover:border-champagne/40"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-champagne/30 bg-champagne/10 text-champagne transition-colors duration-300 group-hover:bg-champagne group-hover:text-obsidian">
                <Car size={22} />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/10 bg-obsidian/60 px-3 py-1 text-[11px] text-ivory/75">
                <Mountain size={12} className="text-champagne" />
                Rider Friendly
              </span>
            </div>
            <h3 className="font-display text-2xl text-ivory group-hover:text-champagne transition-colors">
              Parking Facility
            </h3>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ivory/70">
              Ample parking space available for in-house guests. A perfect stopover for biking enthusiasts exploring mountainous terrains.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-ivory/10 bg-obsidian/50 px-3 py-1 text-[11px] text-ivory/75">
                In-House Guest Parking
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
