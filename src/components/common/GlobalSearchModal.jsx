import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Bed, Utensils, Tag, Compass, HelpCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSearch } from '../../context/SearchContext'
import { ROOMS } from '../../data/rooms'
import { HOTEL_FACILITIES } from '../../data/facilities'
import { MENU_ITEMS } from '../../data/dining'
import { OFFERS } from '../../data/offers'
import { TRAVEL_DESTINATIONS } from '../../data/travel'
import { FAQ_ITEMS } from '../../data/faq'

export default function GlobalSearchModal() {
  const { isSearchOpen, closeSearch } = useSearch()
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!isSearchOpen) {
      setQuery('')
    }
  }, [isSearchOpen])

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()

    const matches = []

    // Search Rooms
    ROOMS.forEach((r) => {
      if (r.name.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.type.toLowerCase().includes(q)) {
        matches.push({
          id: `room-${r.slug}`,
          type: 'Room',
          icon: Bed,
          title: r.name,
          subtitle: `${r.type} • ${r.price}`,
          link: `/rooms/${r.slug}`,
        })
      }
    })

    // Search Facilities
    HOTEL_FACILITIES.forEach((f) => {
      if (f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)) {
        matches.push({
          id: `fac-${f.id}`,
          type: 'Facility',
          icon: Compass,
          title: f.name,
          subtitle: f.category,
          link: '/facilities',
        })
      }
    })

    // Search Dining
    MENU_ITEMS.forEach((m) => {
      if (m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)) {
        matches.push({
          id: `dining-${m.id}`,
          type: 'Dining',
          icon: Utensils,
          title: m.name,
          subtitle: `${m.category} • ${m.price}`,
          link: '/dining',
        })
      }
    })

    // Search Offers
    OFFERS.forEach((o) => {
      if (o.title.toLowerCase().includes(q) || o.description.toLowerCase().includes(q)) {
        matches.push({
          id: `offer-${o.id}`,
          type: 'Offer',
          icon: Tag,
          title: o.title,
          subtitle: o.discount,
          link: '/offers',
        })
      }
    })

    // Search Travel
    TRAVEL_DESTINATIONS.forEach((t) => {
      if (t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.region.toLowerCase().includes(q)) {
        matches.push({
          id: `travel-${t.slug}`,
          type: 'Travel',
          icon: Compass,
          title: t.name,
          subtitle: t.region,
          link: `/travel/${t.slug}`,
        })
      }
    })

    // Search FAQ
    FAQ_ITEMS.forEach((faq) => {
      if (faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q)) {
        matches.push({
          id: `faq-${faq.id}`,
          type: 'FAQ',
          icon: HelpCircle,
          title: faq.question,
          subtitle: faq.category,
          link: '/faq',
        })
      }
    })

    return matches.slice(0, 8)
  }, [query])

  if (!isSearchOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeSearch}
          className="fixed inset-0 bg-obsidian/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-champagne/30 bg-charcoal p-6 shadow-2xl shadow-black/80 z-10"
        >
          {/* Input Header */}
          <div className="relative flex items-center border-b border-ivory/10 pb-4">
            <Search className="text-champagne shrink-0 mr-3" size={20} />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search rooms, dining, facilities, offers, FAQs..."
              className="w-full bg-transparent text-base text-ivory placeholder-ivory/40 focus:outline-none"
            />
            {query && (
              <button onClick={() => setQuery('')} className="mr-2 text-ivory/40 hover:text-ivory">
                <X size={16} />
              </button>
            )}
            <button onClick={closeSearch} className="rounded-full bg-mist p-1.5 text-ivory/70 hover:text-ivory">
              <X size={18} />
            </button>
          </div>

          {/* Quick Suggestions / Results */}
          <div className="mt-4 max-h-[60vh] overflow-y-auto">
            {!query.trim() ? (
              <div className="py-8 text-center text-xs text-ivory/50">
                <p className="mb-3 uppercase tracking-widest text-champagne-light">Suggested Searches</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['Deluxe Room', 'Breakfast included', 'Infinity pool', 'Airport transfer', 'Spa rituals', 'Villa'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="rounded-full border border-ivory/10 bg-mist px-3 py-1 text-xs text-ivory/70 hover:border-champagne/40 hover:text-champagne transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : results.length > 0 ? (
              <div className="flex flex-col gap-2">
                {results.map((res) => {
                  const Icon = res.icon
                  return (
                    <Link
                      key={res.id}
                      to={res.link}
                      onClick={closeSearch}
                      className="group flex items-center justify-between rounded-xl border border-transparent p-3 hover:border-champagne/30 hover:bg-mist transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-obsidian text-champagne border border-champagne/20">
                          <Icon size={18} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] uppercase tracking-wider text-champagne font-medium">
                              {res.type}
                            </span>
                          </div>
                          <h4 className="text-sm font-medium text-ivory group-hover:text-champagne transition-colors">
                            {res.title}
                          </h4>
                          <p className="text-xs text-ivory/50">{res.subtitle}</p>
                        </div>
                      </div>
                      <ArrowRight size={16} className="text-ivory/40 opacity-0 group-hover:opacity-100 group-hover:text-champagne transition-all" />
                    </Link>
                  )
                })}
              </div>
            ) : (
              <div className="py-12 text-center text-sm text-ivory/60">
                No matching results found for "<span className="text-champagne">{query}</span>"
              </div>
            )}
          </div>

          {/* Footer note */}
          <div className="mt-4 flex items-center justify-between border-t border-ivory/10 pt-3 text-[11px] text-ivory/40">
            <span>Press <kbd className="rounded bg-obsidian px-1.5 py-0.5 text-champagne">ESC</kbd> or click outside to close</span>
            <span>Hotel Golden Pagoda Concierge Search</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
