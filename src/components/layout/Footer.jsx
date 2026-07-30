import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, ArrowUpRight } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'

export default function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-obsidian-soft text-ivory/80 pt-20 pb-24 sm:pb-12">
      <div className="container-lux">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 sm:grid-cols-2">
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="font-display text-3xl text-ivory">
              {siteConfig.name}
            </Link>
            <p className="text-xs leading-relaxed text-ivory/60 max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3 mt-2 text-champagne">
              <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="hover:text-champagne-light">
                <Instagram size={18} />
              </a>
              <a href={siteConfig.social.facebook} target="_blank" rel="noreferrer" className="hover:text-champagne-light">
                <Facebook size={18} />
              </a>
              <a href={siteConfig.social.twitter} target="_blank" rel="noreferrer" className="hover:text-champagne-light">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base text-ivory uppercase tracking-wider mb-4">Quick Navigation</h4>
            <ul className="flex flex-col gap-2.5 text-xs">
              {['About Us', 'Accommodation', 'Facilities', 'Dining Venues', 'Offers & Packages', 'Travel Guide', 'Photo Gallery', 'FAQ'].map(
                (item) => {
                  const slug = item === 'About Us' ? '/about' : item === 'Dining Venues' ? '/dining' : item === 'Offers & Packages' ? '/offers' : item === 'Travel Guide' ? '/travel' : item === 'Photo Gallery' ? '/gallery' : `/${item.toLowerCase().replace(/ /g, '')}`
                  return (
                    <li key={item}>
                      <Link to={slug} className="hover:text-champagne transition-colors">
                        {item}
                      </Link>
                    </li>
                  )
                }
              )}
            </ul>
          </div>

          {/* Suites & Experiences */}
          <div>
            <h4 className="font-display text-base text-ivory uppercase tracking-wider mb-4">Luxury Suites</h4>
            <ul className="flex flex-col gap-2.5 text-xs">
              <li>
                <Link to="/rooms/deluxe-coastal-room" className="hover:text-champagne transition-colors">
                  Deluxe Coastal Room
                </Link>
              </li>
              <li>
                <Link to="/rooms/ocean-view-room" className="hover:text-champagne transition-colors">
                  Ocean View Sanctuary
                </Link>
              </li>
              <li>
                <Link to="/rooms/heritage-suite" className="hover:text-champagne transition-colors">
                  Heritage Luxury Suite
                </Link>
              </li>
              <li>
                <Link to="/rooms/lagi-pool-villa" className="hover:text-champagne transition-colors">
                  Lagi Private Pool Villa
                </Link>
              </li>
              <li>
                <Link to="/rooms/penthouse-residence" className="hover:text-champagne transition-colors">
                  Oceanfront Penthouse
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-3">
            <h4 className="font-display text-base text-ivory uppercase tracking-wider mb-2">Concierge & Contact</h4>
            <p className="text-xs text-ivory/60 flex items-start gap-2">
              <MapPin size={16} className="text-champagne shrink-0 mt-0.5" />
              <span>{siteConfig.address}</span>
            </p>
            <p className="text-xs text-ivory/60 flex items-center gap-2">
              <Phone size={16} className="text-champagne shrink-0" />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-champagne">{siteConfig.phoneFormatted}</a>
            </p>
            <p className="text-xs text-ivory/60 flex items-center gap-2">
              <Mail size={16} className="text-champagne shrink-0" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-champagne">{siteConfig.email}</a>
            </p>

            <Link
              to="/book-now"
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-champagne px-4 py-2.5 text-xs uppercase tracking-widest font-semibold text-obsidian self-start shadow-md hover:bg-champagne-light transition-colors"
            >
              <span>Reserve Suite</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/40 gap-4">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All Rights Reserved. Luxury Hospitality Redefined.</p>
          <div className="flex gap-6">
            <Link to="/faq" className="hover:text-champagne">Privacy Policy</Link>
            <Link to="/faq" className="hover:text-champagne">Terms of Service</Link>
            <Link to="/contact" className="hover:text-champagne">Concierge Support</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
