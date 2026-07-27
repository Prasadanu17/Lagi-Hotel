import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import Hero from '../components/sections/Hero'
import SectionHeading from '../components/ui/SectionHeading'
import RoomCard from '../components/sections/RoomCard'
import AmenityCard from '../components/sections/AmenityCard'
import ExperienceCard from '../components/sections/ExperienceCard'
import OfferCard from '../components/sections/OfferCard'
import StatsSection from '../components/sections/StatsSection'
import TestimonialSlider from '../components/sections/TestimonialSlider'
import LazyImage from '../components/ui/LazyImage'
import Button from '../components/ui/Button'
import { ROOMS } from '../data/rooms'
import { AMENITIES, DINING_MENUS, EXPERIENCES, OFFERS } from '../data/content'
import { fadeUp, staggerContainer } from '../animations/variants'

const NEARBY_EXPERIENCES = [
  {
    heading: 'Taste what the locals eat',
    caption: 'Hidden Food Gems',
    text: 'Beyond Mall Road and tourist menus lies the real flavour of Darjeeling. From steaming momos in tucked-away corners to family-run kitchens and early-morning tea stalls, discover the spots locals swear by.',
    button: 'Explore food',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Skip the tourist traps',
    caption: 'Real local spots',
    text: 'Trade crowded menus for neighbourhood tables and streetside vendors that are loved by people who live here, not by passing tour groups.',
    button: 'Find local eats',
    image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Find places locals trust',
    caption: 'Off the beaten path',
    text: 'Discover intimate cafés, hidden food stalls, and small restaurants that prioritise flavour, community, and the stories behind every meal.',
    button: 'See the guide',
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Transparent fares. Reliable rides.',
    caption: 'Travel with confidence',
    text: 'Move between destinations with ease — expert recommendations, reliable transfers, and local guidance so nothing gets in the way of the day.',
    button: 'Book transport',
    image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1400&auto=format&fit=crop',
  },
  {
    heading: 'Go beyond sightseeing',
    caption: 'More than the checklist',
    text: 'This section is not about ticking boxes — it is about discovering the meals, walks, and hidden moments that make the destination feel alive.',
    button: 'Explore more',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1400&auto=format&fit=crop',
  },
]

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeItem = NEARBY_EXPERIENCES[activeIndex]
  const sectionRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry = null
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry
            }
          }
        })

        if (bestEntry) {
          const index = Number(bestEntry.target.dataset.index)
          setActiveIndex((current) => (current === index ? current : index))
        }
      },
      {
        rootMargin: '-30% 0px -40% 0px',
        threshold: [0.3, 0.5, 0.7],
      }
    )

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <PageTransition>
      <Helmet>
        <title>Lagi Hotel — Where Stillness Meets Splendor</title>
        <meta
          name="description"
          content="Lagi Hotel is a luxury coastal sanctuary in Goa offering curated suites, cinematic dining, and bespoke experiences."
        />
      </Helmet>

      <Hero />

      {/* Nearby experiences section */}
      <section className="container-lux py-24 sm:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="col-span-1 lg:col-span-6 pr-0 lg:pr-24 pl-0 lg:pl-20">
            <div className="sticky top-36">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-lg"
                >
                  <p className="text-[10px] md:text-[12px] font-bold tracking-[0.25em] uppercase text-white/70 mb-2 font-glacial">
                    EXPERIENCES NEARBY
                  </p>
                  <h2 className="mt-2 md:mt-4 text-[28px] md:text-[52px] leading-[1.1] tracking-[-0.02em] font-bold text-white font-baskerville whitespace-pre-line">
                    {activeItem.heading}
                  </h2>
                  <p className="mt-3 md:mt-5 text-[14px] md:text-[22px] uppercase tracking-wide font-bold text-white/80 font-montserrat">
                    {activeItem.caption}
                  </p>
                  <p className="mt-4 md:mt-6 text-[15px] md:text-[18px] leading-[1.6] text-white/80 font-avenir">
                    {activeItem.text}
                  </p>
                  <Button
                    to="/travel"
                    className="mt-8 md:mt-14 inline-flex items-center gap-3 md:gap-5 rounded-full border border-white/25 bg-white/5 px-5 md:px-6 py-3 md:py-4 text-[10px] md:text-[12px] font-bold tracking-[0.2em] uppercase text-white transition-all hover:border-white/40 hover:bg-white/10 font-glacial"
                  >
                    <span className="grid h-8 w-8 md:h-10 md:w-10 place-items-center rounded-full border border-white/20 transition group-hover:border-white/35">
                      <span className="text-[16px] md:text-[18px] leading-none">›</span>
                    </span>
                    <span>{activeItem.button}</span>
                  </Button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

              <div className="col-span-1 lg:col-span-6">
            <div className="space-y-28">
              {NEARBY_EXPERIENCES.map((item, index) => (
                <motion.section
                  key={item.heading}
                  ref={(el) => (sectionRefs.current[index] = el)}
                  data-index={index}
                  className="relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.55 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="h-[70vh] w-full">
                    <div className="h-full w-full overflow-hidden bg-neutral-100 shadow-[0_10px_30px_rgba(0,0,0,0.08)] relative rounded-4xl">
                      <LazyImage
                        src={item.image}
                        alt={item.heading}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </motion.section>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-lux pb-24">
        <StatsSection />
      </section>

      {/* Rooms preview */}
      <section className="container-lux py-8 sm:py-16">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Accommodation" title="Suites & Villas" />
          <Link
            to="/rooms"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-champagne hover:text-champagne-light"
          >
            View All Rooms <ArrowUpRight size={14} />
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.15)}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ROOMS.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </motion.div>
      </section>

      {/* Dining */}
      <section id="restaurant" className="container-lux scroll-mt-24 py-24 sm:py-32">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Dining"
            title="Flavors Rooted in Place"
            subtitle="Three tables, one philosophy: every plate begins with fishermen, farmers, and foragers from the coast."
          />
          <span className="text-xs uppercase tracking-[0.2em] text-champagne">Open daily</span>
        </div>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer(0.15)}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {DINING_MENUS.map((venue) => (
            <motion.article key={venue.name} variants={fadeUp} className="group overflow-hidden rounded-2xl bg-charcoal">
              <LazyImage src={venue.image} alt={venue.name} className="aspect-4/3 w-full" imgClassName="transition-transform duration-700 group-hover:scale-105" />
              <div className="flex flex-col gap-3 p-6">
                <h3 className="font-display text-2xl">{venue.name}</h3>
                <p className="text-sm leading-relaxed text-ivory/60">{venue.description}</p>
                <span className="pt-2 text-xs uppercase tracking-[0.2em] text-champagne">Open {venue.hours}</span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* Amenities */}
      <section id="facilities" className="container-lux scroll-mt-24 py-24 sm:py-32">
        <SectionHeading
          align="center"
          eyebrow="Facilities"
          title="Everything You Need, Nothing You Don't"
          subtitle="A curated set of amenities designed for rest, connection, and quiet indulgence."
        />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer(0.12)}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {AMENITIES.map((a) => (
            <AmenityCard key={a.title} amenity={a} />
          ))}
        </motion.div>
      </section>

      {/* Experiences */}
      <section id="experiences" className="scroll-mt-24 bg-obsidian-soft py-24 sm:py-32">
        <div className="container-lux">
          <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Beyond the Room" title="Curated Experiences" />
            <span className="text-xs uppercase tracking-[0.2em] text-champagne">Made for the curious</span>
          </div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer(0.12)}
            className="flex flex-col gap-10"
          >
            {EXPERIENCES.slice(0, 3).map((exp) => (
              <ExperienceCard key={exp.title} experience={exp} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Offers */}
      <section id="offers" className="container-lux scroll-mt-24 py-24 sm:py-32">
        <SectionHeading
          eyebrow="Special Rates"
          title="Stay a Little Longer"
          subtitle="Curated packages designed around the way you like to travel — book directly for the best available rate."
        />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer(0.15)}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {OFFERS.map((offer) => (
            <OfferCard key={offer.title} offer={offer} />
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="container-lux py-24 sm:py-32">
        <SectionHeading align="center" eyebrow="Guest Stories" title="Moments Remembered" />
        <div className="mt-14">
          <TestimonialSlider />
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-lux pb-24 sm:pb-32">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="flex flex-col items-center gap-6 rounded-3xl border border-ivory/10 bg-linear-to-br from-charcoal to-obsidian-soft px-8 py-16 text-center sm:px-16"
        >
          <h2 className="max-w-xl text-4xl sm:text-5xl">Ready to Slow Down?</h2>
          <p className="max-w-md text-ivory/60">
            Reserve your suite directly with us for the best rate, guaranteed.
          </p>
          <Button to="/book-now">Book Your Stay</Button>
        </motion.div>
      </section>
    </PageTransition>
  )
}
