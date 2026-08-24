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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [travelDropdownOpen, setTravelDropdownOpen] = useState(false)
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
                        className="absolute left-0 top-full pt-2 w-64 z-50"
                      >
                        <div className="rounded-2xl border border-champagne/30 bg-charcoal p-3 shadow-2xl backdrop-blur-xl flex flex-col gap-1">
                          <Link
                            to="/explore-rinchenpong"
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs normal-case font-medium text-champagne bg-champagne/10 hover:bg-champagne/20 transition-colors mb-2"
                          >
                            <span>Explore Rinchenpong</span>
                            <span className="text-[10px] uppercase">Experience</span>
                          </Link>
                          <span className="px-3 py-1 text-[10px] uppercase tracking-widest text-champagne font-medium border-b border-ivory/10 mb-1">
                            Regional Destinations
                          </span>
                          {TRAVEL_DESTINATIONS.map((dest) => (
                            <Link
                              key={dest.slug}
                              to={`/travel/${dest.slug}`}
                              className="flex items-center justify-between rounded-xl px-3 py-2 text-xs normal-case text-ivory/80 hover:bg-mist hover:text-champagne transition-colors"
                            >
                              <span>{dest.name}</span>
                              <span className="text-[10px] text-ivory/40 uppercase">{dest.region}</span>
                            </Link>
                          ))}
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
