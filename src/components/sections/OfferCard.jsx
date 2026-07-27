import { motion } from 'framer-motion'
import LazyImage from '../ui/LazyImage'
import Button from '../ui/Button'
import { fadeUp } from '../../animations/variants'

export default function OfferCard({ offer }) {
  return (
    <motion.div variants={fadeUp} className="group relative overflow-hidden rounded-2xl bg-charcoal">
      <div className="relative h-64 overflow-hidden">
        <LazyImage
          src={offer.image}
          alt={offer.title}
          className="h-full w-full"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <span className="absolute left-4 top-4 rounded-full bg-champagne px-4 py-1.5 text-xs uppercase tracking-wide text-obsidian">
          {offer.discount}
        </span>
      </div>
      <div className="flex flex-col gap-3 p-6">
        <h3 className="font-display text-xl">{offer.title}</h3>
        <p className="text-sm leading-relaxed text-ivory/60">{offer.description}</p>
        <span className="text-xs uppercase tracking-[0.2em] text-ivory/40">{offer.validity}</span>
        <Button to="/book-now" variant="outline" className="mt-2 self-start !px-6 !py-2.5 text-xs">
          Reserve Offer
        </Button>
      </div>
    </motion.div>
  )
}
