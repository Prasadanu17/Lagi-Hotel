import { useParams, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Clock, Compass, Sparkles } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import LazyImage from '../components/ui/LazyImage'
import Button from '../components/ui/Button'
import { TRAVEL_DESTINATIONS } from '../data/travel'
import { fadeUp, staggerContainer } from '../animations/variants'

export default function TravelDetail() {
  const { slug } = useParams()
  const destination = TRAVEL_DESTINATIONS.find((item) => item.slug === slug)

  if (!destination) return <Navigate to="/travel" replace />

  return (
    <PageTransition>
      <Helmet>
        <title>{`${destination.name} — Hotel Golden Pagoda`}</title>
        <meta name="description" content={destination.description} />
      </Helmet>

      <section className="relative flex h-[65vh] items-end overflow-hidden">
        <LazyImage src={destination.image} alt={destination.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/20 to-obsidian/10" />
        <div className="container-lux relative pb-14">
          <Link to="/travel" className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/70 hover:text-champagne">
            <ArrowLeft size={14} /> Back to Travel
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm uppercase tracking-[0.32em] text-champagne/90">{destination.region}</p>
            <h1 className="mt-4 text-5xl sm:text-6xl lg:text-7xl">{destination.name}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ivory/80">{destination.overview}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/book-now" className="px-8!">Reserve Your Stay</Button>
              <Button to="/travel" variant="outline" className="px-8!">
                Explore More Destinations
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-lux py-20 sm:py-28">
        <div className="grid gap-16 lg:grid-cols-[2fr_1fr]">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="flex flex-col gap-10"
          >
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-6">
                <SectionHeading eyebrow="Destination Details" title="What makes this place special" align="left" />
                <p className="text-base leading-relaxed text-ivory/70">{destination.description}</p>
              </div>

              <div className="grid gap-4 rounded-4xl border border-ivory/10 bg-charcoal p-8">
                <div className="flex items-start gap-4 text-ivory/80">
                  <MapPin size={20} className="text-champagne" />
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-ivory/50">Region</p>
                    <p className="mt-2 text-lg text-ivory">{destination.region}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 text-ivory/80">
                  <Clock size={20} className="text-champagne" />
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-ivory/50">Best time to visit</p>
                    <p className="mt-2 text-lg text-ivory">{destination.bestTime}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 text-ivory/80">
                  <Compass size={20} className="text-champagne" />
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-ivory/50">How to get there</p>
                    <p className="mt-2 text-lg text-ivory">{destination.howToGetThere}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-4xl border border-ivory/10 bg-charcoal p-8">
                <h3 className="mb-6 font-display text-2xl text-ivory">Top Experiences</h3>
                <ul className="space-y-3 text-sm text-ivory/70">
                  {destination.topExperiences.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Sparkles size={16} className="mt-1 text-champagne" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-4xl border border-ivory/10 bg-charcoal p-8">
                <h3 className="mb-6 font-display text-2xl text-ivory">Travel Tips</h3>
                <ul className="space-y-3 text-sm text-ivory/70">
                  {destination.tips.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Sparkles size={16} className="mt-1 text-champagne" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-4xl bg-ivory/5 p-8">
                <h3 className="mb-6 font-display text-2xl text-ivory">Highlights</h3>
                <ul className="space-y-3 text-sm text-ivory/70">
                  {destination.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-champagne" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-4xl bg-ivory/5 p-8">
                <h3 className="mb-6 font-display text-2xl text-ivory">Perfect for</h3>
                <p className="text-sm leading-relaxed text-ivory/70">{destination.perfectFor}</p>
              </div>
            </div>
          </motion.div>

          <motion.aside
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="space-y-6"
          >
            {destination.gallery.map((src, index) => (
              <LazyImage
                key={src}
                src={src}
                alt={`${destination.name} gallery ${index + 1}`}
                className="h-72 w-full rounded-4xl object-cover"
              />
            ))}
          </motion.aside>
        </div>
      </section>

      <section className="bg-obsidian-soft py-24">
        <div className="container-lux">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer(0.1)}
            className="grid gap-8"
          >
            <SectionHeading eyebrow="Plan Your Stay" title="Practical Notes" align="left" />
            <motion.div className="grid gap-6 sm:grid-cols-3">
              {destination.practical.map((item) => (
                <motion.div key={item.title} variants={fadeUp} className="rounded-4xl border border-ivory/10 bg-charcoal p-8">
                  <h4 className="mb-4 text-lg font-display text-ivory">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-ivory/70">{item.content}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
