import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import BookingForm from '../components/sections/BookingForm'
import LazyImage from '../components/ui/LazyImage'
import { fadeUp } from '../animations/variants'

export default function BookNow() {
  return (
    <PageTransition>
      <Helmet>
        <title>Book Now — Lagi Hotel</title>
        <meta name="description" content="Reserve your stay at Lagi Hotel directly for the best available rate." />
      </Helmet>

      <section className="container-lux pb-16 pt-40 sm:pt-48">
        <SectionHeading
          eyebrow="Reservations"
          title="Book Your Stay"
          subtitle="Complete the form below and our reservations team will confirm availability and finalize your booking within 24 hours."
        />
      </section>

      <section className="container-lux pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="rounded-2xl border border-ivory/10 p-6 sm:p-10"
          >
            <BookingForm />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="hidden flex-col gap-6 lg:flex"
          >
            <LazyImage
              src="https://images.unsplash.com/photo-1611048267451-e6ed903d4a38?q=80&w=1200&auto=format&fit=crop"
              alt="Lagi Hotel suite"
              className="aspect-[4/5] w-full rounded-2xl"
            />
            <div className="rounded-2xl border border-ivory/10 p-6">
              <h3 className="mb-2 font-display text-xl text-champagne">Best Rate Guarantee</h3>
              <p className="text-sm leading-relaxed text-ivory/60">
                Booking directly with us always guarantees our lowest available rate, plus complimentary breakfast and early check-in when available.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
