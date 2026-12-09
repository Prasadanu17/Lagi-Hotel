import { useMemo, useState } from 'react'
import { Sparkles, CalendarDays, Compass, RotateCcw } from 'lucide-react'
import { TRAVEL_DESTINATIONS } from '../../data/travel'
import { NEARBY_ATTRACTIONS } from '../../data/attractions'
import Button from '../ui/Button'

const INTEREST_OPTIONS = ['Nature', 'Culture', 'Adventure', 'Food', 'Shopping']
const PACE_OPTIONS = [
  { id: 'relaxed', label: 'Relaxed', stopsPerDay: 1 },
  { id: 'moderate', label: 'Moderate', stopsPerDay: 2 },
  { id: 'active', label: 'Active', stopsPerDay: 3 },
]

function matchesInterest(text, interest) {
  return text.toLowerCase().includes(interest.toLowerCase())
}

function buildItinerary({ days, interests, paceId }) {
  const pace = PACE_OPTIONS.find((p) => p.id === paceId) || PACE_OPTIONS[1]
  const selectedInterests = interests.length ? interests : INTEREST_OPTIONS

  const pool = [
    ...TRAVEL_DESTINATIONS.map((d) => ({
      id: d.slug,
      name: d.name,
      blurb: d.description,
      type: 'destination',
      score: selectedInterests.filter((i) =>
        matchesInterest(`${d.name} ${d.region} ${d.description}`, i)
      ).length,
    })),
    ...NEARBY_ATTRACTIONS.map((a) => ({
      id: a.id,
      name: a.name,
      blurb: a.description,
      type: 'nearby',
      score: selectedInterests.filter((i) =>
        matchesInterest(`${a.name} ${a.category} ${a.description}`, i)
      ).length,
    })),
  ]
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))

  const used = new Set()
  const schedule = []

  for (let day = 1; day <= days; day += 1) {
    const stops = []
    for (let s = 0; s < pace.stopsPerDay; s += 1) {
      const pick = pool.find((item) => !used.has(item.id))
      if (!pick) break
      used.add(pick.id)
      stops.push(pick)
    }
    if (stops.length) schedule.push({ day, stops })
  }

  return schedule
}

export default function AITravelPlanner() {
  const [days, setDays] = useState(3)
  const [interests, setInterests] = useState(['Nature', 'Culture'])
  const [pace, setPace] = useState('moderate')
  const [itinerary, setItinerary] = useState(null)

  const canGenerate = days >= 1 && days <= 7

  const summaryLine = useMemo(() => {
    if (!itinerary?.length) return null
    const stopCount = itinerary.reduce((n, d) => n + d.stops.length, 0)
    return `${itinerary.length}-day plan · ${stopCount} curated stops`
  }, [itinerary])

  const toggleInterest = (interest) => {
    setInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    )
    setItinerary(null)
  }

  const handleGenerate = () => {
    if (!canGenerate) return
    setItinerary(buildItinerary({ days, interests, paceId: pace }))
  }

  const handleReset = () => {
    setItinerary(null)
    setDays(3)
    setInterests(['Nature', 'Culture'])
    setPace('moderate')
  }

  return (
    <div className="rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8 shadow-2xl">
      <div className="flex flex-col gap-4 border-b border-ivory/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-champagne">
            <Sparkles size={14} /> Smart Travel Planner
          </span>
          <h3 className="font-display text-2xl sm:text-3xl text-ivory mt-1">
            Build Your Regional Itinerary
          </h3>
          <p className="mt-2 max-w-xl text-sm text-ivory/65 leading-relaxed">
            Tell us how long you are staying and what you love — we will suggest a day-by-day route
            mixing hill towns, heritage sites, and nearby experiences from Hotel Golden Pagoda.
          </p>
        </div>
        {summaryLine && (
          <span className="text-xs uppercase tracking-wider text-champagne font-medium">{summaryLine}</span>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div>
            <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 flex items-center gap-1.5">
              <CalendarDays size={14} /> Trip length (days)
            </label>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setDays(n)
                    setItinerary(null)
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    days === n
                      ? 'bg-champagne text-obsidian font-semibold'
                      : 'bg-mist text-ivory/70 border border-ivory/10 hover:text-ivory'
                  }`}
                >
                  {n} {n === 1 ? 'Day' : 'Days'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
              Interests
            </label>
            <div className="flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((interest) => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`rounded-full px-4 py-2 text-xs uppercase tracking-wider transition-all ${
                    interests.includes(interest)
                      ? 'bg-champagne text-obsidian font-semibold'
                      : 'bg-mist text-ivory/70 border border-ivory/10 hover:text-ivory'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-champagne font-medium mb-2 block">
              Daily pace
            </label>
            <div className="grid grid-cols-3 gap-2">
              {PACE_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    setPace(option.id)
                    setItinerary(null)
                  }}
                  className={`rounded-xl py-2.5 text-xs font-medium transition-colors ${
                    pace === option.id
                      ? 'bg-champagne text-obsidian font-semibold'
                      : 'border border-ivory/15 bg-obsidian text-ivory'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={!canGenerate}
              className="inline-flex items-center gap-2 rounded-xl bg-champagne px-6 py-3 text-xs uppercase tracking-widest font-semibold text-obsidian hover:bg-champagne-light transition-colors disabled:opacity-50"
            >
              <Compass size={14} /> Generate itinerary
            </button>
            {itinerary && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-xl border border-ivory/15 px-4 py-3 text-xs uppercase tracking-wider text-ivory/70 hover:text-ivory"
              >
                <RotateCcw size={14} /> Reset
              </button>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-ivory/10 bg-obsidian-soft/80 p-5 sm:p-6 min-h-[280px]">
          {!itinerary ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-4 py-8">
              <Sparkles className="text-champagne/60 mb-3" size={28} />
              <p className="text-sm text-ivory/60 max-w-sm">
                Your personalized day plan will appear here. Adjust filters and tap generate to explore
                the region at your pace.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-5 max-h-[420px] overflow-y-auto pr-1">
              {itinerary.map(({ day, stops }) => (
                <div key={day} className="rounded-xl border border-champagne/15 bg-charcoal/80 p-4">
                  <h4 className="text-xs uppercase tracking-[0.2em] text-champagne font-semibold">
                    Day {day}
                  </h4>
                  <ul className="mt-3 space-y-3">
                    {stops.map((stop, idx) => (
                      <li key={stop.id} className="flex gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mist text-[10px] font-semibold text-champagne">
                          {idx + 1}
                        </span>
                        <div>
                          <p className="font-display text-lg text-ivory">{stop.name}</p>
                          <p className="text-xs text-ivory/60 leading-relaxed line-clamp-2">{stop.blurb}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="pt-2 border-t border-ivory/10 flex flex-wrap gap-3">
                <Button to="/contact" variant="primary">
                  Book with concierge
                </Button>
                <Button to="/explore-rinchenpong" variant="outline">
                  Explore Rinchenpong
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
