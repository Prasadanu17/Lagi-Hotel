import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import ContactForm from '../components/sections/ContactForm'
import { SITE } from '../constants/site'
import { fadeUp } from '../animations/variants'

export default function Contact() {
  return (
    <PageTransition>
      <Helmet>
        <title>Contact — Lagi Hotel</title>
        <meta name="description" content="Get in touch with Lagi Hotel — reservations, concierge, and general inquiries." />
      </Helmet>

      <section className="container-lux pb-16 pt-40 sm:pt-48">
        <SectionHeading
          eyebrow="Get In Touch"
          title="We'd Love to Hear From You"
          subtitle="Whether it's a reservation question or a custom itinerary, our concierge team typically replies within a few hours."
        />
      </section>

      <section className="container-lux pb-24 sm:pb-32">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="flex flex-col gap-8">
            <div className="flex flex-col gap-6 rounded-2xl border border-ivory/10 p-8">
              <InfoRow icon={<MapPin size={18} />} label="Address" value={SITE.address} />
              <InfoRow icon={<Phone size={18} />} label="Phone" value={SITE.phone} href={`tel:${SITE.phone}`} />
              <InfoRow icon={<Mail size={18} />} label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
              <InfoRow icon={<Clock size={18} />} label="Front Desk" value={SITE.hours.frontDesk} />
            </div>

            <div className="overflow-hidden rounded-2xl border border-ivory/10">
              <iframe
                title="Lagi Hotel location"
                src={SITE.mapEmbed}
                width="100%"
                height="280"
                style={{ border: 0, filter: 'grayscale(0.4) invert(0.92) contrast(0.9)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="rounded-2xl border border-ivory/10 p-8 sm:p-10">
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}

function InfoRow({ icon, label, value, href }) {
  const content = (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 text-champagne">{icon}</span>
      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-[0.2em] text-ivory/40">{label}</span>
        <span className="text-sm text-ivory/80">{value}</span>
      </div>
    </div>
  )
  return href ? <a href={href}>{content}</a> : content
}
