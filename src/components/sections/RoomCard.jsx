import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import LazyImage from '../ui/LazyImage'
import { fadeUp } from '../../animations/variants'

export default function RoomCard({ room }) {
  return (
    <motion.div variants={fadeUp} className="group relative flex flex-col overflow-hidden rounded-2xl bg-charcoal">
      <Link to={`/rooms/${room.slug}`} className="relative block h-72 overflow-hidden sm:h-80">
        <LazyImage
          src={room.image}
          alt={room.name}
          className="h-full w-full"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
        <span className="absolute right-4 top-4 rounded-full bg-ivory/10 px-3 py-1 text-xs uppercase tracking-wide text-ivory backdrop-blur-sm">
          {room.size}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl sm:text-2xl">{room.name}</h3>
          <span className="whitespace-nowrap font-serif-lux text-lg text-champagne">{room.price}<span className="text-xs text-ivory/50">/night</span></span>
        </div>
        <p className="text-sm leading-relaxed text-ivory/60">{room.description}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {room.amenities.slice(0, 3).map((a) => (
            <span key={a} className="rounded-full border border-ivory/15 px-3 py-1 text-[11px] text-ivory/60">
              {a}
            </span>
          ))}
        </div>
        <Link
          to={`/rooms/${room.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-champagne transition-colors hover:text-champagne-light"
        >
          View Suite <ArrowUpRight size={14} />
        </Link>
      </div>
    </motion.div>
  )
}
