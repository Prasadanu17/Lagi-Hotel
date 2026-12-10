import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, ArrowUpRight } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'

export default function Footer() {
  return (
    <footer className="border-t border-[#800020]/30 bg-[#5C1025] text-[#FAF7F2]/85 pt-20 pb-24 sm:pb-12">
      <div className="container-lux">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 sm:grid-cols-2">
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="font-display text-3xl text-[#FAF7F2]">
              {siteConfig.name}
            </Link>
            <p className="text-xs leading-relaxed text-[#FAF7F2]/75 max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3 mt-2 text-[#F5EBDD]">
              <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="Hotel Golden Pagoda on Instagram" className="hover:text-white">
                <Instagram size={18} />
              </a>
              <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" aria-label="Hotel Golden Pagoda on Facebook" className="hover:text-white">
                <Facebook size={18} />
              </a>
              <a href={siteConfig.social.twitter} target="_blank" rel="noreferrer" aria-label="Hotel Golden Pagoda on Twitter" className="hover:text-white">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base text-[#FAF7F2] uppercase tracking-wider mb-4">Quick Navigation</h3>
            <ul className="flex flex-col gap-2.5 text-xs text-[#FAF7F2]/80">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Rooms & Suites', to: '/rooms' },
                { label: 'Explore Sikkim', to: '/travel' },
                { label: 'Photo Gallery', to: '/gallery' },
                ...(import.meta.env.VITE_ENABLE_LIVE_CONDITIONS === 'true'
                  ? [{ label: 'Live Weather & Roads', to: '/live-conditions' }]
                  : []),
                { label: 'Contact & Privacy Policy', to: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-[#F5EBDD] hover:underline transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Suites & Experiences */}
          <div>
            <h3 className="font-display text-base text-[#FAF7F2] uppercase tracking-wider mb-4">Luxury Suites</h3>
            <ul className="flex flex-col gap-2.5 text-xs text-[#FAF7F2]/80">
              <li>
                <Link to="/rooms/deluxe-coastal-room" className="hover:text-[#F5EBDD] hover:underline transition-colors">
                  Deluxe Coastal Room
                </Link>
              </li>
              <li>
                <Link to="/rooms/ocean-view-room" className="hover:text-[#F5EBDD] hover:underline transition-colors">
                  Ocean View Sanctuary
                </Link>
              </li>
              <li>
                <Link to="/rooms/heritage-suite" className="hover:text-[#F5EBDD] hover:underline transition-colors">
                  Heritage Luxury Suite
                </Link>
              </li>
              <li>
                <Link to="/rooms/lagi-pool-villa" className="hover:text-[#F5EBDD] hover:underline transition-colors">
                  Golden Pagoda Royal Suite
                </Link>
              </li>
              <li>
                <Link to="/rooms/penthouse-residence" className="hover:text-[#F5EBDD] hover:underline transition-colors">
                  Oceanfront Penthouse
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-3">
            <h3 className="font-display text-base text-[#FAF7F2] uppercase tracking-wider mb-2">Concierge &amp; Contact</h3>
            <p className="text-xs text-[#FAF7F2]/80 flex items-start gap-2">
              <MapPin size={16} className="text-[#F5EBDD] shrink-0 mt-0.5" />
              <span>{siteConfig.address}</span>
            </p>
            <p className="text-xs text-[#FAF7F2]/80 flex items-center gap-2">
              <Phone size={16} className="text-[#F5EBDD] shrink-0" />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-white">{siteConfig.phoneFormatted}</a>
            </p>
            <p className="text-xs text-[#FAF7F2]/80 flex items-center gap-2">
              <Mail size={16} className="text-[#F5EBDD] shrink-0" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">{siteConfig.email}</a>
            </p>

            <Link
              to="/book-now"
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#FAF7F2] px-4 py-2.5 text-xs uppercase tracking-widest font-semibold text-[#800020] self-start shadow-md hover:bg-[#F5EBDD] transition-colors"
            >
              <span>Reserve Suite</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#FAF7F2]/15 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FAF7F2]/70 gap-4">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All Rights Reserved. Crafted by{' '}
            <a
              href={siteConfig.website}
              target="_blank"
              rel="noreferrer"
              className="text-[#F5EBDD] font-medium hover:underline"
            >
              SH1ELD Tech
            </a>
            .
          </p>
          <div className="flex flex-wrap gap-6">
            {import.meta.env.VITE_ENABLE_LIVE_CONDITIONS === 'true' && (
              <Link to="/live-conditions" className="hover:text-white">Live Weather &amp; Roads</Link>
            )}
            <Link to="/contact#privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-white">Concierge Support</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
