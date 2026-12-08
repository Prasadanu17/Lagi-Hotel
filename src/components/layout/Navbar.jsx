import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search, Heart, Scale, ChevronDown } from 'lucide-react'
import { useWishlist } from '../../context/WishlistContext'
import { useCompare } from '../../context/CompareContext'
import { useSearch } from '../../context/SearchContext'
import { TRAVEL_DESTINATIONS } from '../../data/travel'
import { siteConfig } from '../../config/siteConfig'
import WishlistModal from '../common/WishlistModal'

const DISTRICT_SPOTLIGHTS = {
  rinchenpong: [
    {
      name: 'Gangtok',
      badge: 'POPULAR',
      to: '/travel/gangtok',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Geyzing',
      badge: 'POPULAR',
      to: '/travel/geyzng',
      image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Mangan',
      badge: 'EXPLORE',
      to: '/travel/mnagan',
      image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Namchi',
      badge: 'EXPLORE',
      to: '/travel/namchi',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=900&auto=format&fit=crop',
    },
  ],
  gangtok: [
    {
      name: 'Tsomgo Lake',
      badge: 'POPULAR',
      to: '/travel/gangtok',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Rumtek Monastery',
      badge: 'POPULAR',
      to: '/travel/gangtok',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'MG Marg',
      badge: 'EXPLORE',
      to: '/travel/gangtok',
      image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Tashi Viewpoint',
      badge: 'EXPLORE',
      to: '/travel/gangtok',
      image: 'https://images.unsplash.com/photo-1508873699372-7ae6d8a4e071?q=80&w=900&auto=format&fit=crop',
    },
  ],
  geyzng: [
    {
      name: 'Khecheopalri Lake',
      badge: 'POPULAR',
      to: '/travel/geyzng',
      image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Pemayangtse Monastery',
      badge: 'POPULAR',
      to: '/travel/geyzng',
      image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Rabdentse Ruins',
      badge: 'EXPLORE',
      to: '/travel/geyzng',
      image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Kanchenjunga Falls',
      badge: 'EXPLORE',
      to: '/travel/geyzng',
      image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=80&w=900&auto=format&fit=crop',
    },
  ],
  mnagan: [
    {
      name: 'Gurudongmar Lake',
      badge: 'POPULAR',
      to: '/travel/mnagan',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Yumthang Valley',
      badge: 'POPULAR',
      to: '/travel/mnagan',
      image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Lachung Monastery',
      badge: 'EXPLORE',
      to: '/travel/mnagan',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Zero Point',
      badge: 'EXPLORE',
      to: '/travel/mnagan',
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=900&auto=format&fit=crop',
    },
  ],
  namchi: [
    {
      name: 'Char Dham',
      badge: 'POPULAR',
      to: '/travel/namchi',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Samdruptse Hill',
      badge: 'POPULAR',
      to: '/travel/namchi',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Temi Tea Garden',
      badge: 'EXPLORE',
      to: '/travel/namchi',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Tendong Hill',
      badge: 'EXPLORE',
      to: '/travel/namchi',
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=900&auto=format&fit=crop',
    },
  ],
  pakyong: [
    {
      name: 'Aritar Lake',
      badge: 'POPULAR',
      to: '/travel/pakyong',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Zuluk Silk Route',
      badge: 'POPULAR',
      to: '/travel/pakyong',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Saramsa Garden',
      badge: 'EXPLORE',
      to: '/travel/pakyong',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Pakyong Ridge',
      badge: 'EXPLORE',
      to: '/travel/pakyong',
      image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=900&auto=format&fit=crop',
    },
  ],
  soreng: [
    {
      name: 'Barsey Sanctuary',
      badge: 'POPULAR',
      to: '/travel/soreng',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Rinchenpong Monastery',
      badge: 'POPULAR',
      to: '/travel/soreng',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Varsey Trek Trail',
      badge: 'EXPLORE',
      to: '/travel/soreng',
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=900&auto=format&fit=crop',
    },
    {
      name: 'Hee Bermiok Valley',
      badge: 'EXPLORE',
      to: '/travel/soreng',
      image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=900&auto=format&fit=crop',
    },
  ],
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [travelDropdownOpen, setTravelDropdownOpen] = useState(false)
  const [hoveredDistrict, setHoveredDistrict] = useState('rinchenpong')
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const location = useLocation()

  const { wishlist } = useWishlist()
  const { compareList } = useCompare()
  const { openSearch } = useSearch()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setTravelDropdownOpen(false)
  }, [location.pathname])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Travel', path: '/travel', hasDropdown: true },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-obsidian-soft/95 backdrop-blur-xl border-b border-ivory/10 shadow-2xl py-4'
          : 'bg-gradient-to-b from-obsidian/90 via-obsidian/40 to-transparent py-6'
      }`}
    >
      <nav className="container-lux flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-display text-2xl sm:text-3xl tracking-wider text-ivory group-hover:text-champagne transition-colors">
            {siteConfig.name}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.2em]">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path

            if (link.hasDropdown) {
              return (
                <li
                  key={link.name}
                  className="relative group"
                  onMouseEnter={() => setTravelDropdownOpen(true)}
                  onMouseLeave={() => setTravelDropdownOpen(false)}
                >
                  <Link
                    to={link.path}
                    className={`flex items-center gap-1 py-1 transition-colors ${
                      isActive ? 'text-champagne font-medium' : 'text-ivory/80 hover:text-champagne'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronDown size={12} className="transition-transform group-hover:rotate-180" />
                  </Link>

                  {/* Mega Dropdown */}
                  <AnimatePresence>
                    {travelDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px] z-50"
                      >
                        <div className="rounded-3xl border border-champagne/30 bg-charcoal/95 p-6 shadow-2xl shadow-black/80 backdrop-blur-xl">
                          <div className="grid grid-cols-12 gap-6 items-start">
                            {/* Left: Districts List */}
                            <div className="col-span-5 border-r border-ivory/10 pr-5 flex flex-col gap-1">
                              <span className="px-3 pb-2 font-display text-xl normal-case tracking-normal text-ivory">
                                Districts
                              </span>
                              <Link
                                to="/explore-rinchenpong"
                                onMouseEnter={() => setHoveredDistrict('rinchenpong')}
                                onClick={() => setTravelDropdownOpen(false)}
                                className={`rounded-xl px-3 py-2 text-xs normal-case tracking-normal font-medium transition-colors mb-1 ${
                                  hoveredDistrict === 'rinchenpong'
                                    ? 'text-champagne bg-champagne/15 border border-champagne/30'
                                    : 'text-ivory/80 hover:bg-mist hover:text-champagne border border-transparent'
                                }`}
                              >
                                Explore Rinchenpong
                              </Link>
                              {TRAVEL_DESTINATIONS.map((dest) => {
                                const displayName = dest.slug === 'mnagan' ? 'Mangan' : dest.name
                                const isActiveDist = hoveredDistrict === dest.slug
                                return (
                                  <Link
                                    key={dest.slug}
                                    to={`/travel/${dest.slug}`}
                                    onMouseEnter={() => setHoveredDistrict(dest.slug)}
                                    onClick={() => setTravelDropdownOpen(false)}
                                    className={`rounded-xl px-3 py-1.5 text-xs normal-case tracking-normal transition-colors ${
                                      isActiveDist
                                        ? 'text-champagne bg-champagne/15 font-medium'
                                        : 'text-ivory/80 hover:bg-mist hover:text-champagne'
                                    }`}
                                  >
                                    {displayName}
                                  </Link>
                                )
                              })}
                            </div>

                            {/* Right: 2x2 Image Cards for Hovered District */}
                            <div className="col-span-7 grid grid-cols-2 gap-3.5">
                              {(DISTRICT_SPOTLIGHTS[hoveredDistrict] || DISTRICT_SPOTLIGHTS.rinchenpong).map((spot) => (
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
                                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <span className="absolute top-2 left-2 rounded bg-champagne px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-obsidian shadow">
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
        <div className="flex items-center gap-3">
          {/* Global Search Button */}
          <button
            onClick={openSearch}
            title="Search site (Ctrl + K)"
            className="flex items-center gap-1.5 rounded-full border border-ivory/15 bg-mist px-3 py-1.5 text-xs text-ivory/80 hover:border-champagne hover:text-champagne transition-all"
          >
            <Search size={14} />
            <span className="hidden sm:inline text-[11px] uppercase tracking-wider">Search</span>
          </button>

          {/* Wishlist Indicator Button */}
          <button
            onClick={() => setWishlistOpen(true)}
            title="Saved Wishlist Rooms"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 bg-mist text-ivory hover:border-champagne hover:text-champagne transition-all"
          >
            <Heart size={16} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-champagne text-[10px] font-bold text-obsidian">
                {wishlist.length}
              </span>
            )}
          </button>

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
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-champagne via-champagne-light to-champagne px-5 py-2.5 text-xs uppercase tracking-widest font-semibold text-obsidian shadow-md hover:shadow-champagne/20 transition-all"
          >
            Book Now
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 bg-mist text-ivory"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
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
            className="lg:hidden border-b border-ivory/10 bg-charcoal/95 backdrop-blur-xl px-6 py-6"
          >
            <ul className="flex flex-col gap-4 text-sm uppercase tracking-widest">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 text-ivory/90 hover:text-champagne"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-ivory/10">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setWishlistOpen(true)
                  }}
                  className="flex w-full items-center justify-between text-ivory/90 hover:text-champagne py-2"
                >
                  <span>Saved Rooms</span>
                  {wishlist.length > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-champagne text-[10px] font-bold text-obsidian">
                      {wishlist.length}
                    </span>
                  )}
                </button>
              </li>
              <li className="pt-4 border-t border-ivory/10">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-xl bg-champagne py-3 text-xs uppercase tracking-widest font-semibold text-obsidian"
                >
                  Book Now
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <WishlistModal isOpen={wishlistOpen} onClose={() => setWishlistOpen(false)} />
    </header>
  )
}
