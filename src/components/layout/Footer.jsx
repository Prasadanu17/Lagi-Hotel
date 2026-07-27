import { Link } from 'react-router-dom'
import { AtSign, Globe, MapPin, Phone, Mail } from 'lucide-react'
import { NAV_LINKS, SITE } from '../../constants/site'

export default function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-obsidian-soft">
      <div className="container-lux grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-5">
          <Link to="/" className="font-display text-2xl tracking-[0.25em] text-ivory">
            LAGI<span className="text-champagne">.</span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-ivory/60">{SITE.description}</p>
          <div className="flex gap-4 pt-2">
            <a href={SITE.socials[0].href} aria-label="Instagram" className="text-ivory/60 transition-colors hover:text-champagne">
              <AtSign size={20} />
            </a>
            <a href={SITE.socials[1].href} aria-label="Facebook" className="text-ivory/60 transition-colors hover:text-champagne">
              <Globe size={20} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-xs uppercase tracking-[0.3em] text-champagne">Explore</h3>
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-ivory/70 transition-colors hover:text-champagne">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-xs uppercase tracking-[0.3em] text-champagne">Contact</h3>
          <ul className="flex flex-col gap-4 text-sm text-ivory/70">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-champagne" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-champagne" />
              <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-champagne" />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-xs uppercase tracking-[0.3em] text-champagne">Hours</h3>
          <ul className="flex flex-col gap-3 text-sm text-ivory/70">
            <li>Front Desk — {SITE.hours.frontDesk}</li>
            <li>Restaurant — {SITE.hours.restaurant}</li>
            <li>Spa — {SITE.hours.spa}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10 py-6">
        <div className="container-lux flex flex-col items-center justify-between gap-3 text-xs text-ivory/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Lagi Hotel. All rights reserved.</p>
          <p>Designed with quiet luxury in mind.</p>
        </div>
      </div>
    </footer>
  )
}
