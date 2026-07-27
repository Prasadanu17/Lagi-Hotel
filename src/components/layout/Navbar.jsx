import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { NAV_LINKS, ROOM_LINKS, TRAVEL_LINKS, SITE } from '../../constants/site'
import Button from '../ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState('')
  const [previewItem, setPreviewItem] = useState(null)
  const [mobileSubmenu, setMobileSubmenu] = useState('')

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const getDropdownLinks = (dropdown) => {
    if (dropdown === 'rooms') return ROOM_LINKS
    if (dropdown === 'travel') return TRAVEL_LINKS
    return []
  }

  useEffect(() => {
    if (!activeDropdown) {
      setPreviewItem(null)
      return
    }

    const links = getDropdownLinks(activeDropdown)
    setPreviewItem(links[0] ?? null)
  }, [activeDropdown])

  const handleItemHover = (item) => {
    setPreviewItem(item)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'bg-obsidian/90 backdrop-blur-md py-4 shadow-lg shadow-black/20' : 'bg-transparent py-7'
      }`}
    >
      <nav className="container-lux flex items-center justify-between">
        <Link to="/" className="font-display text-xl sm:text-2xl tracking-[0.25em] text-ivory">
          LAGI<span className="text-champagne">.</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li
                key={link.to}
                className="relative"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.dropdown)}
                onMouseLeave={() => link.dropdown && setActiveDropdown('')}
              >
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-1 text-xs uppercase tracking-[0.2em] transition-colors duration-300 hover:text-champagne ${
                      isActive ? 'text-champagne' : 'text-ivory/80'
                    }`
                  }
                >
                  {link.label}
                  {link.dropdown && <ChevronDown size={14} className="text-ivory/60" />}
                </NavLink>

                {link.dropdown && activeDropdown === link.dropdown && (
                  <div
                    className="absolute left-0 top-full z-20 grid w-[24rem] grid-cols-[minmax(180px,1fr)_180px] gap-3 rounded-3xl border border-ivory/10 bg-charcoal/95 p-3 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
                    onMouseEnter={() => setActiveDropdown(link.dropdown)}
                    onMouseLeave={() => setActiveDropdown('')}
                  >
                    <ul className="flex flex-col gap-2">
                      {getDropdownLinks(link.dropdown).map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            onMouseEnter={() => handleItemHover(item)}
                            className="block rounded-2xl px-4 py-2 text-sm text-ivory transition-colors duration-200 hover:bg-ivory/5 hover:text-champagne"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    {previewItem && (
                      <Link
                        to={previewItem.to}
                        className="relative overflow-hidden rounded-3xl bg-black/5 transition duration-300 hover:scale-[1.02]"
                      >
                        <img
                          src={previewItem.image}
                          alt={previewItem.label}
                          className="h-48 w-full object-cover transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 text-sm text-ivory">
                          <p className="font-display text-base leading-tight">{previewItem.label}</p>
                        </div>
                      </Link>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <Button to="/book-now" variant="primary" className="!px-6 !py-2.5 text-xs">
            Book Now
          </Button>
        </div>

        <button
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="text-ivory lg:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="container-lux flex flex-col gap-6 py-8">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  {link.dropdown ? (
                    <>
                      <div className="flex items-center justify-between gap-4">
                        <NavLink
                          to={link.to}
                          onClick={() => setOpen(false)}
                          className={({ isActive }) =>
                            `font-display text-2xl transition-colors duration-300 ${
                              isActive ? 'text-champagne' : 'text-ivory'
                            }`
                          }
                        >
                          {link.label}
                        </NavLink>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileSubmenu((current) => (current === link.dropdown ? '' : link.dropdown))
                          }
                          className="text-ivory"
                          aria-label={`Toggle ${link.label} submenu`}
                        >
                          <ChevronDown
                            size={18}
                            className={`${mobileSubmenu === link.dropdown ? 'rotate-180' : ''} transition-transform duration-300`}
                          />
                        </button>
                      </div>
                      {mobileSubmenu === link.dropdown && (
                        <ul className="mt-4 flex flex-col gap-3 border-l border-ivory/10 pl-4 text-sm text-ivory/70">
                          {getDropdownLinks(link.dropdown).map((item) => (
                            <li key={item.to}>
                              <NavLink
                                to={item.to}
                                onClick={() => setOpen(false)}
                                className="block transition-colors duration-200 hover:text-champagne"
                              >
                                {item.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to={link.to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `font-display text-2xl transition-colors duration-300 ${
                          isActive ? 'text-champagne' : 'text-ivory'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  )}
                </li>
              ))}
              <li>
                <Button to="/book-now" onClick={() => setOpen(false)} className="w-full">
                  Book Now
                </Button>
              </li>
              <li className="text-sm text-ivory/50">{SITE.phone}</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
