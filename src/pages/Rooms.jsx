import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import RoomCard from '../components/sections/RoomCard'
import { ROOMS } from '../data/rooms'
import { staggerContainer } from '../animations/variants'

export default function Rooms() {
  return (
    <PageTransition>
      <Helmet>
        <title>Rooms & Suites — Lagi Hotel</title>
        <meta
          name="description"
          content="Explore Lagi Hotel's suites and villas — from garden-facing rooms to private pool villas with butler service."
        />
      </Helmet>

      <section className="container-lux pb-16 pt-40 sm:pt-48">
        <SectionHeading
          eyebrow="Accommodation"
          title="Rooms & Suites"
          subtitle="Each of our 64 suites and villas is designed around natural light, considered materials, and quiet luxury. Choose the setting that matches your rhythm."
        />
      </section>

      <section className="container-lux pb-24 sm:pb-32">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer(0.12)}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ROOMS.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </motion.div>
      </section>

    </PageTransition>
  )
}
