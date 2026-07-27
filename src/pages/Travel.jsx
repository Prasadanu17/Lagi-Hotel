import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import LazyImage from '../components/ui/LazyImage'
import Button from '../components/ui/Button'
import { TRAVEL_DESTINATIONS } from '../data/travel'
import { fadeUp, staggerContainer } from '../animations/variants'

export default function Travel() {
  return (
    <PageTransition>
      <Helmet>
        <title>Travel — Lagi Hotel</title>
        <meta
          name="description"
          content="Explore our travel destinations around Gangtok, Geyzing, Mnagan, Namchi, Pakyong, and Soreng."
        />
      </Helmet>

      <section className="container-lux pb-16 pt-40 sm:pt-48">
        <SectionHeading
          eyebrow="Travel"
          title="Discover the Region"
          subtitle="From hilltop towns to tea terraces, explore the destinations that frame your stay with us."
          align="center"
        />
      </section>

      <section className="container-lux pb-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer(0.12)}
          className="grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          {TRAVEL_DESTINATIONS.map((destination) => (
            <motion.article
              key={destination.slug}
              id={destination.slug}
              variants={fadeUp}
              className="group overflow-hidden rounded-3xl border border-ivory/10 bg-charcoal"
            >
              <Link to={`/travel/${destination.slug}`} className="relative block h-72 overflow-hidden sm:h-80">
                <LazyImage
                  src={destination.image}
                  alt={destination.name}
                  className="h-full w-full object-cover"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-obsidian/85 via-transparent to-transparent" />
                <div className="absolute left-6 bottom-6 text-white">
                  <p className="text-xs uppercase tracking-[0.24em] text-champagne">{destination.region}</p>
                  <h2 className="mt-2 text-3xl font-display text-ivory">{destination.name}</h2>
                </div>
              </Link>
              <div className="flex flex-col gap-6 p-8">
                <p className="text-sm leading-relaxed text-ivory/70">{destination.description}</p>
                <Button to={`/travel/${destination.slug}`} variant="outline" className="self-start">
                  View Details
                </Button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </PageTransition>
  )
}
