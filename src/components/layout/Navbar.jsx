import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Scale, ChevronDown, Radio } from 'lucide-react'
import { useCompare } from '../../context/CompareContext'
import { TRAVEL_DESTINATIONS } from '../../data/travel'
import { siteConfig } from '../../config/siteConfig'

const DISTRICT_SPOTLIGHTS = {
  rinchenpong: [
    {
      name: 'Gangtok',
      badge: 'POPULAR',
      to: '/travel/gangtok',
      image: '/assets/sikkim/east/mg-marg.jpg',
    },
    {
      name: 'Geyzing',
      badge: 'POPULAR',
      to: '/travel/geyzng',
      image: '/assets/sikkim/west/khecheopalri-lake.jpg',
    },
    {
      name: 'Mangan',
      badge: 'EXPLORE',
      to: '/travel/mnagan',
      image: '/assets/sikkim/north/gurudongmar-lake.jpg',
    },
    {
      name: 'Namchi',
      badge: 'EXPLORE',
      to: '/travel/namchi',
      image: '/assets/sikkim/south/namchi.jpg',
    },
  ],
  gangtok: [
    {
      name: 'Tsomgo Lake',
      badge: 'POPULAR',
      to: '/travel/gangtok',
      image: '/assets/sikkim/east/tsomgo-lake.jpg',
    },
    {
      name: 'Rumtek Monastery',
      badge: 'POPULAR',
      to: '/travel/gangtok',
      image: '/assets/sikkim/east/rumtek-monastery.jpg',
    },
    {
      name: 'MG Marg',
      badge: 'EXPLORE',
      to: '/travel/gangtok',
      image: '/assets/sikkim/east/mg-marg.jpg',
    },
    {
      name: 'Tashi Viewpoint',
      badge: 'EXPLORE',
      to: '/travel/gangtok',
      image: '/assets/sikkim/east/tashi-view-point.jpg',
    },
  ],
  geyzng: [
    {
      name: 'Khecheopalri Lake',
      badge: 'POPULAR',
      to: '/travel/geyzng',
      image: '/assets/sikkim/west/khecheopalri-lake.jpg',
    },
    {
      name: 'Pemayangtse Monastery',
      badge: 'POPULAR',
      to: '/travel/geyzng',
      image: '/assets/sikkim/west/pemayangtse-monastery.jpg',
    },
    {
      name: 'Rabdentse Ruins',
      badge: 'EXPLORE',
      to: '/travel/geyzng',
      image: '/assets/sikkim/west/rabdentse-ruins.jpg',
    },
    {
      name: 'Kanchenjunga Falls',
      badge: 'EXPLORE',
      to: '/travel/geyzng',
      image: '/assets/sikkim/west/Kanchenjunga-Falls.jpg',
    },
  ],
  mnagan: [
    {
      name: 'Gurudongmar Lake',
      badge: 'POPULAR',
      to: '/travel/mnagan',
      image: '/assets/sikkim/north/gurudongmar-lake.jpg',
    },
    {
      name: 'Yumthang Valley',
      badge: 'POPULAR',
      to: '/travel/mnagan',
      image: '/assets/sikkim/north/lachung-valley.jpg',
    },
    {
      name: 'Lachung Monastery',
      badge: 'EXPLORE',
      to: '/travel/mnagan',
      image: '/assets/sikkim/north/Lachung-Monastery.jpg',
    },
    {
      name: 'Zero Point',
      badge: 'EXPLORE',
      to: '/travel/mnagan',
      image: '/assets/sikkim/north/Kala-Patthar.jpg',
    },
  ],
  namchi: [
    {
      name: 'Char Dham',
      badge: 'POPULAR',
      to: '/travel/namchi',
      image: '/assets/sikkim/south/namchi.jpg',
    },
    {
      name: 'Samdruptse Hill',
      badge: 'POPULAR',
      to: '/travel/namchi',
      image: '/assets/sikkim/south/Samdruptse-Hill.webp',
    },
    {
      name: 'Temi Tea Garden',
      badge: 'EXPLORE',
      to: '/travel/namchi',
      image: '/assets/sikkim/south/temi-tarku.jpg',
    },
    {
      name: 'Tendong Hill',
      badge: 'EXPLORE',
      to: '/travel/namchi',
      image: '/assets/sikkim/south/Tendong-Hill.avif',
    },
  ],
  pakyong: [
    {
      name: 'Aritar Lake',
      badge: 'POPULAR',
      to: '/travel/pakyong',
      image: '/assets/sikkim/east/aritar-lake.png',
    },
    {
      name: 'Zuluk Silk Route',
      badge: 'POPULAR',
      to: '/travel/pakyong',
      image: '/assets/sikkim/east/Zuluk.png',
    },
    {
      name: 'Saramsa Garden',
      badge: 'EXPLORE',
      to: '/travel/pakyong',
      image: '/assets/sikkim/east/Saramsa-Garden.jpg',
    },
    {
      name: 'Pakyong Ridge',
      badge: 'EXPLORE',
      to: '/travel/pakyong',
      image: '/assets/sikkim/east/Gnathang-Valley.jpg',
    },
  ],
  soreng: [
    {
      name: 'Barsey Sanctuary',
      badge: 'POPULAR',
      to: '/travel/soreng',
      image: '/assets/sikkim/west/Varsey-Sanctuary.webp',
    },
    {
      name: 'Rinchenpong Monastery',
      badge: 'POPULAR',
      to: '/travel/soreng',
      image: '/assets/sikkim/west/Rinchenpong.avif',
    },
    {
      name: 'Varsey Trek Trail',
      badge: 'EXPLORE',
      to: '/travel/soreng',
      image: '/assets/sikkim/west/Soreng.jpg',
    },
    {
      name: 'Hee Bermiok Valley',
      badge: 'EXPLORE',
      to: '/travel/soreng',
      image: '/assets/sikkim/west/Bermiok.webp',
    },
  ],
}

const EXPLORE_DROPDOWN_LINKS = [
  { label: 'Explore Destinations', to: '/travel' },
  { label: 'Six Districts of Sikkim', to: '/travel#districts' },
  { label: 'Festivals & Events', to: '/travel#festivals' },
  { label: 'Travel Guidelines', to: '/travel#guidelines' },
  { label: 'Permits & Documents', to: '/travel#permits' },
  ...(import.meta.env.VITE_ENABLE_LIVE_CONDITIONS === 'true'
    ? [{ label: 'Live Travel Updates', to: '/live-conditions', isLive: true }]
    : []),
  { label: 'Smart Travel Tips', to: '/travel#tips' },
  { label: 'Travel FAQs', to: '/travel#faqs' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false)
  const [travelDropdownOpen, setTravelDropdownOpen] = useState(false)
  const [hoveredDistrict, setHoveredDistrict] = useState('gangtok')
  const dropdownRef = useRef(null)
  const openedViaHoverRef = useRef(false)
  const location = useLocation()

  const { compareList } = useCompare()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setMobileExploreOpen(false)
    setTravelDropdownOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setTravelDropdownOpen(false)
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setTravelDropdownOpen(false)
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Explore Sikkim', path: '/travel', hasDropdown: true },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-xl border-b border-[#DDD0C2] shadow-md py-3 sm:py-4'
          : 'bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#DDD0C2]/70 py-3.5 sm:py-5'
      }`}
    >
      <nav className="container-lux flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 min-w-0 group">
          <span className="font-display text-lg sm:text-2xl lg:text-3xl tracking-wide sm:tracking-wider text-ivory group-hover:text-champagne transition-colors whitespace-nowrap truncate">
            {siteConfig.name}
          </span>
          <span className="hidden sm:inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.2em]">
          {navLinks.map((link) => {
            const isActive = link.hasDropdown
              ? location.pathname.startsWith('/travel') || location.pathname === '/live-conditions'
              : location.pathname === link.path

            if (link.hasDropdown) {
              return (
                <li
                  key={link.name}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => {
                    if (!travelDropdownOpen) {
                      openedViaHoverRef.current = true
                      setTravelDropdownOpen(true)
                    }
                  }}
                  onMouseLeave={() => {
                    openedViaHoverRef.current = false
                    setTravelDropdownOpen(false)
                  }}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      to={link.path}
                      className={`py-1 transition-colors ${
                        isActive ? 'text-champagne font-medium' : 'text-ivory/80 hover:text-champagne'
                      }`}
                    >
                      {link.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        if (openedViaHoverRef.current) {
                          openedViaHoverRef.current = false
                          setTravelDropdownOpen(true)
                        } else {
                          setTravelDropdownOpen((prev) => !prev)
                        }
                      }}
                      aria-expanded={travelDropdownOpen}
                      aria-haspopup="true"
                      aria-label="Toggle Explore Sikkim menu"
                      className={`p-1 transition-colors ${
                        isActive ? 'text-champagne' : 'text-ivory/80 hover:text-champagne'
                      }`}
                    >
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${travelDropdownOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Mega Dropdown */}
                  <AnimatePresence>
                    {travelDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[740px] max-w-[calc(100vw-2rem)] z-50"
                      >
                        <div className="rounded-3xl border border-[#DDD0C2] bg-[#FAF7F2] p-6 shadow-2xl shadow-[#332B28]/15 backdrop-blur-xl">
                          <div className="grid grid-cols-12 gap-6 items-start">
                            {/* Left: Organized Travel Guide Links */}
                            <div className="col-span-5 border-r border-ivory/10 pr-5 flex flex-col gap-1">
                              <span className="px-3 pb-1.5 font-display text-lg normal-case tracking-normal text-ivory">
                                Explore Sikkim
                              </span>
                              {EXPLORE_DROPDOWN_LINKS.map((item) => {
                                const currentFull = `${location.pathname}${location.hash}`
                                const isItemActive = item.to.includes('#')
                                  ? currentFull === item.to
                                  : location.pathname === item.to && !location.hash

                                return (
                                  <Link
                                    key={item.to}
                                    to={item.to}
                                    onClick={() => setTravelDropdownOpen(false)}
                                    className={`flex items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-xs normal-case tracking-normal transition-colors ${
                                      item.isLive
                                        ? isItemActive
                                          ? 'bg-[#800020] text-white font-semibold'
                                          : 'mt-1 mb-1 border border-[#800020]/30 bg-[#800020]/10 text-[#800020] font-medium hover:bg-[#800020] hover:text-white'
                                        : isItemActive
                                          ? 'text-champagne bg-champagne/15 font-medium'
                                          : 'text-ivory/80 hover:bg-mist hover:text-champagne'
                                    }`}
                                  >
                                    <span>{item.label}</span>
                                    {item.isLive && <Radio size={12} className="shrink-0" />}
                                  </Link>
                                )
                              })}
                            </div>

                            {/* Right: 6 Districts Selector + 2x2 Spotlight Cards */}
                            <div className="col-span-7 flex flex-col gap-3.5">
                              <div className="flex flex-wrap gap-1.5">
                                {TRAVEL_DESTINATIONS.map((dest) => {
                                  const displayName = dest.slug === 'mnagan' ? 'Mangan' : dest.name
                                  const isActiveDist = hoveredDistrict === dest.slug
                                  return (
                                    <Link
                                      key={dest.slug}
                                      to={`/travel/${dest.slug}`}
                                      onMouseEnter={() => setHoveredDistrict(dest.slug)}
                                      onFocus={() => setHoveredDistrict(dest.slug)}
                                      onClick={() => setTravelDropdownOpen(false)}
                                      className={`rounded-full px-3 py-1 text-[11px] normal-case tracking-normal transition-colors ${
                                        isActiveDist
                                          ? 'bg-[#800020] text-white font-medium'
                                          : 'border border-[#DDD0C2] bg-white/60 text-ivory/80 hover:border-[#800020]/40 hover:text-champagne'
                                      }`}
                                    >
                                      {displayName}
                                    </Link>
                                  )
                                })}
                              </div>

                              <div className="grid grid-cols-2 gap-3">
                                {(DISTRICT_SPOTLIGHTS[hoveredDistrict] || DISTRICT_SPOTLIGHTS.gangtok).map((spot) => (
                                  <Link
                                    key={`${hoveredDistrict}-${spot.name}`}
                                    to={spot.to}
                                    onClick={() => setTravelDropdownOpen(false)}
                                    className="group overflow-hidden rounded-xl border border-ivory/10 bg-obsidian/70 hover:border-champagne/40 transition-all"
                                  >
                                    <div className="relative h-24 w-full overflow-hidden">
                                      <img
                                        src={spot.image}
                                        alt={spot.name}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                      />
                                      <span className="absolute top-2 left-2 rounded bg-[#800020] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white shadow">
                                        {spot.badge}
                                      </span>
                                    </div>
                                    <div className="py-2 px-2 text-center">
                                      <span className="font-display text-sm normal-case tracking-normal text-ivory group-hover:text-champagne transition-colors">
                                        {spot.name}
                                      </span>
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            }

            return (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className={`relative py-1 transition-colors ${
                    isActive ? 'text-champagne font-medium' : 'text-ivory/80 hover:text-champagne'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 bottom-0 h-0.5 w-full bg-champagne"
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Compare Indicator */}
          {compareList.length > 0 && (
            <div
              title="Comparing Rooms"
              className="relative hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 bg-champagne/10 text-champagne"
            >
              <Scale size={16} />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-champagne text-[10px] font-bold text-obsidian">
                {compareList.length}
              </span>
            </div>
          )}

          {/* Book Now primary CTA */}
          <Link
            to="/book-now"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#800020] px-5 py-2.5 text-xs uppercase tracking-widest font-semibold text-white shadow-md hover:bg-[#5C1025] transition-all"
          >
            Book Now
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 bg-mist text-ivory"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-ivory/10 bg-charcoal/95 backdrop-blur-xl px-6 py-6"
          >
            <ul className="flex flex-col gap-3 text-sm uppercase tracking-widest">
              {navLinks.map((link) => {
                if (link.hasDropdown) {
                  const isExploreActive =
                    location.pathname.startsWith('/travel') || location.pathname === '/live-conditions'
                  return (
                    <li key={link.name} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => setMobileExploreOpen((prev) => !prev)}
                        aria-expanded={mobileExploreOpen}
                        className={`flex w-full items-center justify-between py-1 text-left transition-colors ${
                          isExploreActive ? 'text-champagne font-semibold' : 'text-ivory/90 hover:text-champagne'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${mobileExploreOpen ? 'rotate-180' : ''}`}
                        />
                      </button>

                      {mobileExploreOpen && (
                        <div className="mt-2 ml-3 flex flex-col gap-2 border-l border-champagne/30 pl-4 text-xs normal-case tracking-normal">
                          {EXPLORE_DROPDOWN_LINKS.map((item) => (
                            <Link
                              key={item.to}
                              to={item.to}
                              onClick={() => setMobileMenuOpen(false)}
                              className={`py-1 transition-colors ${
                                item.isLive
                                  ? 'font-semibold text-[#800020] hover:text-[#5C1025]'
                                  : 'text-ivory/80 hover:text-champagne'
                              }`}
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  )
                }
                return (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-1 transition-colors ${
                        location.pathname === link.path
                          ? 'text-champagne font-semibold'
                          : 'text-ivory/90 hover:text-champagne'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                )
              })}
              <li className="pt-4 border-t border-ivory/10">
                <Link
                  to="/book-now"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-xl bg-[#800020] py-3 text-xs uppercase tracking-widest font-semibold text-white hover:bg-[#5C1025] transition-colors"
                >
                  Book Now
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
