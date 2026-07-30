import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Calendar, Compass, MapPin, Clock, ArrowRight } from 'lucide-react'

const INTEREST_OPTIONS = ['Nature & Hiking', 'Culture & History', 'Food & Culinary', 'Relaxation & Spa', 'Photography']

export default function AITravelPlanner() {
  const [days, setDays] = useState(3)
  const [selectedInterests, setSelectedInterests] = useState(['Nature & Hiking', 'Food & Culinary'])
  const [generatedItinerary, setGeneratedItinerary] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const toggleInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    )
  }

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      const mockDays = []
      for (let d = 1; d <= days; d++) {
        if (d === 1) {
          mockDays.push({
            day: 'Day 1',
            title: 'Resort Arrival & Sunset Ocean Sail',
            schedule: [
              { time: '02:00 PM', activity: 'VIP Check-in & Signature Kokum Welcome Drink' },
              { time: '04:30 PM', activity: 'Sunset Catamaran Excursion along the cliff cove' },
              { time: '08:00 PM', activity: '4-Course Chef’s Tasting Menu at Coastal Table' },
            ],
          })
        } else if (d === 2) {
          mockDays.push({
            day: 'Day 2',
            title: 'Heritage Spice Plantation & Secret Waterfall Trail',
            schedule: [
              { time: '08:00 AM', activity: 'Private Sunrise Yoga on Shoreline' },
              { time: '10:30 AM', activity: 'Guided tour of local organic spice gardens & tasting' },
              { time: '03:00 PM', activity: 'Forest hike to hidden freshwater waterfall pool' },
              { time: '07:30 PM', activity: 'Open-fire barbecue dinner at Ember & Oak' },
            ],
          })
        } else if (d === 3) {
          mockDays.push({
            day: 'Day 3',
            title: 'Serenity Spa Ritual & Old Town Market Walk',
            schedule: [
              { time: '09:00 AM', activity: '90-min Ayurvedic Herbal Oil Therapy at Serenity Spa' },
              { time: '01:00 PM', activity: 'Curated stroll through brass artisan ateliers in Old Town' },
              { time: '06:00 PM', activity: 'Stargazing terrace astronomy session with sommelier wines' },
            ],
          })
        } else {
          mockDays.push({
            day: `Day ${d}`,
            title: 'Custom Local Exploration & Leisure',
            schedule: [
              { time: '09:00 AM', activity: 'Slow balcony breakfast and poolside lounging' },
              { time: '02:00 PM', activity: 'Tailored private excursion arranged by Concierge' },
            ],
          })
        }
      }
      setGeneratedItinerary(mockDays)
      setIsGenerating(false)
    }, 600)
  }

  return (
    <div className="rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-10 shadow-2xl">
      <div className="max-w-xl">
        <span className="text-xs uppercase tracking-[0.3em] text-champagne">Smart Itinerary Generator</span>
        <h3 className="font-display text-3xl sm:text-4xl text-ivory mt-1">AI Travel Planner</h3>
        <p className="mt-2 text-xs sm:text-sm text-ivory/70 leading-relaxed">
          Specify your trip duration and interests, and let our intelligent engine craft a personalized multi-day excursion itinerary.
        </p>
      </div>

      {/* Input Controls */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-end border-t border-ivory/10 pt-6">
        <div>
          <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
            Trip Duration
          </label>
          <div className="flex items-center gap-2">
            {[2, 3, 5, 7].map((num) => (
              <button
                key={num}
                onClick={() => setDays(num)}
                className={`flex-1 rounded-xl py-2.5 text-xs font-medium transition-colors ${
                  days === num
                    ? 'bg-champagne text-obsidian font-semibold'
                    : 'border border-ivory/15 bg-obsidian text-ivory'
                }`}
              >
                {num} Days
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
            Select Your Preferred Experiences
          </label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => {
              const active = selectedInterests.includes(interest)
              return (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                    active
                      ? 'bg-champagne text-obsidian font-medium'
                      : 'border border-ivory/15 bg-obsidian text-ivory/70 hover:text-ivory'
                  }`}
                >
                  {interest}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-champagne via-champagne-light to-champagne px-6 py-3.5 text-xs uppercase tracking-widest font-semibold text-obsidian shadow-lg shadow-champagne/20 hover:shadow-champagne/40 transition-all disabled:opacity-50"
        >
          <Sparkles size={16} />
          <span>{isGenerating ? 'Generating Custom Itinerary...' : 'Generate My Itinerary'}</span>
        </button>
      </div>

      {/* Generated Itinerary Display */}
      <AnimatePresence>
        {generatedItinerary && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 border-t border-ivory/10 pt-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-display text-2xl text-ivory">Your Customized {days}-Day Itinerary</h4>
              <span className="text-xs text-champagne font-medium">Curated by Lagi Hotel Concierge</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {generatedItinerary.map((dayItem, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-ivory/10 bg-obsidian p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-champagne">
                      {dayItem.day}
                    </span>
                    <h5 className="font-display text-xl text-ivory mt-1">{dayItem.title}</h5>

                    <div className="mt-4 flex flex-col gap-3">
                      {dayItem.schedule.map((item, i) => (
                        <div key={i} className="flex flex-col gap-0.5 text-xs">
                          <span className="text-[11px] text-champagne-light font-medium flex items-center gap-1">
                            <Clock size={11} /> {item.time}
                          </span>
                          <span className="text-ivory/70 leading-relaxed">{item.activity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
