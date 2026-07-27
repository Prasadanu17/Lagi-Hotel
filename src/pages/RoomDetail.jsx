import { useParams, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Check, ArrowLeft } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import LazyImage from '../components/ui/LazyImage'
import Button from '../components/ui/Button'
import RoomCard from '../components/sections/RoomCard'
import { ROOMS } from '../data/rooms'
import { fadeUp, staggerContainer } from '../animations/variants'

export default function RoomDetail() {
  const { slug } = useParams()
  const room = ROOMS.find((r) => r.slug === slug)

  if (!room) return <Navigate to="/rooms" replace />

  const otherRooms = ROOMS.filter((r) => r.slug !== slug).slice(0, 3)

  return (
    <PageTransition>
      <Helmet>
        <title>{room.name} — Lagi Hotel</title>
        <meta name="description" content={room.description} />
      </Helmet>

      <section className="relative flex h-[65vh] items-end overflow-hidden">
        <LazyImage src={room.image} alt={room.name} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/10" />
        <div className="container-lux relative pb-14">
          <Link to="/rooms" className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/70 hover:text-champagne">
            <ArrowLeft size={14} /> Back to Rooms
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl"
          >
            {room.name}
          </motion.h1>
        </div>
      </section>

      <section className="container-lux py-20 sm:py-28">
        <div className="grid gap-16 lg:grid-cols-[2fr_1fr]">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="flex flex-col gap-8">
            <p className="font-serif-lux text-xl leading-relaxed text-ivory/80 sm:text-2xl">{room.description}</p>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {room.gallery.map((src) => (
                <LazyImage key={src} src={src} alt={room.name} className="aspect-[4/3] rounded-2xl first:col-span-2 first:aspect-video" />
              ))}
            </div>

            <div>
              <h3 className="mb-4 font-display text-2xl">Suite Amenities</h3>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={staggerContainer(0.08)}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {room.amenities.map((a) => (
                  <motion.li key={a} variants={fadeUp} className="flex items-center gap-3 text-sm text-ivory/70">
                    <Check size={16} className="text-champagne" /> {a}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>

          <motion.aside
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="h-fit rounded-2xl border border-ivory/10 bg-charcoal p-8"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-ivory/50">From</span>
            <p className="mt-2 font-display text-4xl text-champagne">
              {room.price}
              <span className="text-sm text-ivory/50"> / night</span>
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm text-ivory/60">
              <div className="flex justify-between border-b border-ivory/10 pb-3">
                <span>Room Size</span>
                <span className="text-ivory">{room.size}</span>
              </div>
              <div className="flex justify-between border-b border-ivory/10 pb-3">
                <span>Occupancy</span>
                <span className="text-ivory">{room.occupancy}</span>
              </div>
            </div>
            <Button to={`/book-now?roomType=${encodeURIComponent(room.name)}`} className="mt-8 w-full">
              Reserve This Suite
            </Button>
          </motion.aside>
        </div>
      </section>

      <section className="bg-obsidian-soft py-24">
        <div className="container-lux">
          <h2 className="mb-10 text-3xl sm:text-4xl">You May Also Like</h2>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer(0.12)}
            className="grid grid-cols-1 gap-8 sm:grid-cols-3"
          >
            {otherRooms.map((r) => (
              <RoomCard key={r.slug} room={r} />
            ))}
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
