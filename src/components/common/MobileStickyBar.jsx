import { MessageCircle, Phone, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'

export default function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 block sm:hidden bg-obsidian-soft/95 backdrop-blur-lg border-t border-champagne/20 p-3 shadow-2xl">
      <div className="flex items-center justify-between gap-2 max-w-md mx-auto">
        {/* WhatsApp Link */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-950/40 py-2.5 text-xs font-medium text-emerald-400 active:scale-95 transition-transform"
        >
          <MessageCircle size={16} />
          <span>WhatsApp</span>
        </a>

        {/* Call Link */}
        <a
          href={`tel:${siteConfig.phone}`}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-ivory/10 bg-charcoal py-2.5 text-xs font-medium text-ivory active:scale-95 transition-transform"
        >
          <Phone size={16} className="text-champagne" />
          <span>Call Us</span>
        </a>

        {/* Book Now Button */}
        <Link
          to="/book-now"
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-champagne py-2.5 text-xs font-medium text-obsidian shadow-md shadow-champagne/20 active:scale-95 transition-transform"
        >
          <Calendar size={16} />
          <span>Book Now</span>
        </Link>
      </div>
    </div>
  )
}
