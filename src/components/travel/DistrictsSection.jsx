import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Compass, ArrowRight, MapPin } from 'lucide-react'
import LazyImage from '../ui/LazyImage'
import { TRAVEL_DESTINATIONS } from '../../data/travel'
import { fadeUp } from '../../animations/variants'

const BADGE_BY_SLUG = {
  gangtok: 'POPULAR',
  geyzng: 'POPULAR',
  mnagan: 'EXPLORE',
  namchi: 'EXPLORE',
  pakyong: 'EXPLORE',
  soreng: 'EXPLORE',
}

function getDisplayName(dest) {
  return dest.slug === 'mnagan' ? 'Mangan' : dest.name
}

export default function DistrictsSection() {
  const [selectedKey, setSelectedKey] = useState('rinchenpong')

  const featuredFour = TRAVEL_DESTINATIONS.slice(0, 4)
  const activeDest = TRAVEL_DESTINATIONS.find((d) => d.slug === selectedKey) || null

  return (
    <section className="container-lux py-10 sm:py-14 border-t border-ivory/10">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="rounded-3xl border border-ivory/10 bg-charcoal/70 p-6 sm:p-10 backdrop-blur-sm"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Districts Navigation */}
          <div className="lg:col-span-4 lg:border-r lg:border-ivory/10 lg:pr-8">
            <span className="text-[11px] uppercase tracking-[0.25em] text-champagne font-medium">
              Sikkim Discovery
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl text-ivory mb-6">
              Districts
            </h2>

            <nav className="flex flex-col gap-1.5" aria-label="Sikkim Districts">
              <button
                type="button"
                onClick={() => setSelectedKey('rinchenpong')}
                className={`relative flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition-colors ${
                  selectedKey === 'rinchenpong'
                    ? 'text-champagne font-medium'
                    : 'text-ivory/70 hover:text-ivory'
                }`}
              >
                {selectedKey === 'rinchenpong' && (
                  <motion.span
                    layoutId="districtActiveBg"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl border border-champagne/30 bg-champagne/10"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Compass size={15} className="text-champagne" />
                  Explore Rinchenpong
                </span>
                <ArrowRight size={14} className="relative z-10 text-champagne/80" />
              </button>

              {TRAVEL_DESTINATIONS.map((dest) => {
                const isActive = selectedKey === dest.slug
                return (
                  <button
                    key={dest.slug}
                    type="button"
                    onClick={() => setSelectedKey(dest.slug)}
                    className={`relative flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm transition-colors ${
                      isActive ? 'text-champagne font-medium' : 'text-ivory/70 hover:text-ivory'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="districtActiveBg"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl border border-champagne/30 bg-champagne/10"
                      />
                    )}
                    <span className="relative z-10">{getDisplayName(dest)}</span>
                    <span className="relative z-10 text-[10px] uppercase tracking-wider text-ivory/40">
                      {dest.region}
                    </span>
                  </button>
                )
              })}
            </nav>

            <div className="mt-6 pt-5 border-t border-ivory/10">
              <Link
                to="/explore-rinchenpong"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-champagne hover:text-champagne-light transition-colors"
              >
                <span>Open Rinchenpong Guide</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Right Column: 2x2 District Cards or Selected District Spotlight */}
          <div className="lg:col-span-8">
            {activeDest ? (
              <motion.div
                key={activeDest.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden rounded-2xl border border-ivory/10 bg-obsidian/60"
              >
                <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                  <LazyImage
                    src={activeDest.image}
                    alt={getDisplayName(activeDest)}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-md bg-champagne px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian">
                    {BADGE_BY_SLUG[activeDest.slug] || 'EXPLORE'}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-champagne">
                        {activeDest.region}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl text-ivory mt-0.5">
                        {getDisplayName(activeDest)}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/10 bg-charcoal px-3 py-1 text-[11px] text-ivory/75">
                      <MapPin size={12} className="text-champagne" />
                      {activeDest.bestTime}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-ivory/70">
                    {activeDest.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      to={`/travel/${activeDest.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-champagne px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-champagne-light"
                    >
                      <span>Explore {getDisplayName(activeDest)}</span>
                      <ArrowRight size={13} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSelectedKey('rinchenpong')}
                      className="rounded-full border border-ivory/15 px-5 py-2.5 text-xs uppercase tracking-wider text-ivory/75 hover:border-champagne/40 hover:text-ivory transition-colors"
                    >
                      View All Featured
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {featuredFour.map((dest) => {
                  const badge = BADGE_BY_SLUG[dest.slug] || 'EXPLORE'
                  const title = getDisplayName(dest)
                  return (
                    <Link
                      key={dest.slug}
                      to={`/travel/${dest.slug}`}
                      className="group overflow-hidden rounded-2xl border border-ivory/10 bg-obsidian/60 transition-all duration-300 hover:-translate-y-1 hover:border-champagne/40"
                    >
                      <div className="relative h-44 sm:h-48 w-full overflow-hidden">
                        <LazyImage
                          src={dest.image}
                          alt={title}
                          className="h-full w-full"
                          imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 rounded-md bg-champagne px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian shadow-md">
                          {badge}
                        </span>
                      </div>
                      <div className="py-4 px-4 text-center">
                        <h3 className="font-display text-xl text-ivory transition-colors group-hover:text-champagne">
                          {title}
                        </h3>
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
