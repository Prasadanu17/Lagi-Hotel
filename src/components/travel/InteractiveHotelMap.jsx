import { useState } from 'react'
import { MapPin, Navigation, Compass, ExternalLink } from 'lucide-react'
import { NEARBY_ATTRACTIONS, ATTRACTION_CATEGORIES } from '../../data/attractions'
import { siteConfig } from '../../config/siteConfig'

export default function InteractiveHotelMap() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedPin, setSelectedPin] = useState(NEARBY_ATTRACTIONS[0])

  const filteredPins =
    activeCategory === 'All'
      ? NEARBY_ATTRACTIONS
      : NEARBY_ATTRACTIONS.filter((item) => item.category === activeCategory)

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${siteConfig.coordinates.lat},${siteConfig.coordinates.lng}`

  return (
    <div className="rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8 shadow-2xl">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/10 pb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-champagne">Location & Surroundings</span>
          <h3 className="font-display text-2xl sm:text-3xl text-ivory">Interactive Hotel Map</h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {ATTRACTION_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? 'bg-champagne text-obsidian font-semibold'
                  : 'bg-mist text-ivory/70 border border-ivory/10 hover:text-ivory'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Map Graphic Container */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Map Visual */}
        <div className="lg:col-span-2 relative h-96 sm:h-[450px] w-full overflow-hidden rounded-2xl border border-ivory/15 bg-obsidian-soft p-4 flex flex-col justify-between">
          {/* Simulated Dark Mode Topographic Map Background */}
          <div
            className="absolute inset-0 opacity-40 bg-cover bg-center"
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1600&auto=format&fit=crop")',
            }}
          />
          <div className="absolute inset-0 bg-obsidian/70 backdrop-blur-[2px]" />

          {/* Map Overlay Badge */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian/90 px-3.5 py-1.5 text-xs text-champagne font-medium border border-champagne/20">
              <Compass size={14} /> {siteConfig.name} · M.G. Marg, Gangtok
            </span>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-champagne hover:underline"
            >
              Open in Google Maps <ExternalLink size={12} />
            </a>
          </div>

          {/* Map Pins overlay */}
          <div className="relative z-10 flex flex-wrap gap-3 my-auto justify-center p-4">
            {/* Hotel Pin */}
            <button
              onClick={() =>
                setSelectedPin({
                  name: siteConfig.name,
                  category: 'Hotel Sanctuary',
                  distance: 'On-site',
                  travelTime: '0 mins',
                  image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop',
                  description: siteConfig.description,
                })
              }
              className="group flex items-center gap-2 rounded-full bg-champagne px-4 py-2 text-xs font-semibold text-obsidian shadow-xl shadow-champagne/30 animate-pulse"
            >
              <MapPin size={16} />
              <span>★ {siteConfig.name}</span>
            </button>

            {/* Attractions Pins */}
            {filteredPins.map((place) => (
              <button
                key={place.id}
                onClick={() => setSelectedPin(place)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-all ${
                  selectedPin?.id === place.id
                    ? 'bg-ivory text-obsidian font-semibold scale-105 shadow-lg'
                    : 'bg-obsidian/90 text-ivory/80 border border-ivory/20 hover:border-champagne hover:text-champagne'
                }`}
              >
                <MapPin size={14} className="text-champagne" />
                <span>{place.name}</span>
              </button>
            ))}
          </div>

          <div className="relative z-10 text-[11px] text-ivory/50">
            Click any location pin to view details and travel directions.
          </div>
        </div>

        {/* Selected Location Card */}
        {selectedPin && (
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-champagne/20 bg-obsidian p-6">
            <div>
              <div className="relative h-44 w-full overflow-hidden rounded-xl mb-4">
                <img
                  src={selectedPin.image}
                  alt={selectedPin.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-obsidian/80 px-2.5 py-1 text-[10px] uppercase tracking-wider text-champagne border border-champagne/20">
                  {selectedPin.category}
                </span>
              </div>

              <h4 className="font-display text-2xl text-ivory">{selectedPin.name}</h4>
              <div className="mt-2 flex items-center gap-3 text-xs text-champagne">
                <span>📍 {selectedPin.distance}</span>
                <span>•</span>
                <span>🚗 {selectedPin.travelTime}</span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-ivory/70">{selectedPin.description}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-ivory/10">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  selectedPin.name + ' Goa'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-champagne py-3 text-xs uppercase tracking-widest font-semibold text-obsidian hover:bg-champagne-light transition-colors"
              >
                <Navigation size={14} /> Get Directions
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
