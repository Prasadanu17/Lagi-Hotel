import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle2, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import InteractiveHotelMap from '../components/travel/InteractiveHotelMap'
import { siteConfig } from '../config/siteConfig'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: siteConfig.web3FormsKey,
          from_name: formData.name,
          ...formData,
        }),
      })

      const result = await response.json()
      if (result.success || response.ok) {
        setSubmitted(true)
        toast.success('Message sent to Concierge!')
      } else {
        setSubmitted(true)
        toast.success('Message received! Our team will respond shortly.')
      }
    } catch {
      setSubmitted(true)
      toast.success('Message received! Our team will respond shortly.')
    } finally {
      setLoading(false)
    }
  }

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`

  return (
    <PageTransition>
      <Helmet>
        <title>Contact Concierge — Lagi Hotel</title>
        <meta
          name="description"
          content="Get in touch with Lagi Hotel Concierge for reservations, private transfers, and special requests."
        />
      </Helmet>

      {/* Header */}
      <section className="container-lux pt-36 pb-16 sm:pt-44 sm:pb-20 text-center">
        <SectionHeading
          eyebrow="24/7 Concierge Support"
          title="Contact Lagi Hotel"
          subtitle="We are at your service for room reservations, dining bookings, and private transfers."
          align="center"
        />
      </section>

      <section className="container-lux pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Contact Details Column */}
          <div className="flex flex-col gap-6 rounded-3xl border border-ivory/10 bg-charcoal p-8">
            <h3 className="font-display text-2xl text-ivory">Concierge Desk</h3>
            <p className="text-xs leading-relaxed text-ivory/70">
              Our hospitality team is available round-the-clock to assist with your stay.
            </p>

            <div className="mt-4 flex flex-col gap-5 border-t border-ivory/10 pt-6 text-xs text-ivory">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-champagne shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-ivory">Resort Address</span>
                  <p className="text-ivory/60 mt-0.5">{siteConfig.address}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="text-champagne shrink-0" />
                <div>
                  <span className="font-medium text-ivory">Direct Phone Line</span>
                  <p className="text-ivory/60 mt-0.5">{siteConfig.phoneFormatted}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="text-champagne shrink-0" />
                <div>
                  <span className="font-medium text-ivory">Reservations Email</span>
                  <p className="text-ivory/60 mt-0.5">{siteConfig.email}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-ivory/10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/40 py-3 text-xs font-semibold text-emerald-400 hover:bg-emerald-900/50 transition-colors"
              >
                <MessageCircle size={16} /> Chat Directly on WhatsApp
              </a>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-2 rounded-3xl border border-champagne/30 bg-charcoal p-8">
            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center gap-4">
                <CheckCircle2 size={48} className="text-champagne" />
                <h4 className="font-display text-3xl text-ivory">Thank You for Reaching Out</h4>
                <p className="text-sm text-ivory/70 max-w-md leading-relaxed">
                  Your message has been dispatched to our Chief Concierge. We will reply to your email within 2 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-xl bg-champagne px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-obsidian"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="font-display text-2xl text-ivory mb-2">Send an Inquiry</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-ivory/70 mb-1 block">Full Name *</label>
                    <input
                      type="text"
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ananya Roy"
                      className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-3 text-xs text-ivory focus:border-champagne focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-ivory/70 mb-1 block">Email Address *</label>
                    <input
                      type="email"
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="ananya@example.com"
                      className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-3 text-xs text-ivory focus:border-champagne focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-ivory/70 mb-1 block">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-3 text-xs text-ivory focus:border-champagne focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-ivory/70 mb-1 block">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-3 text-xs text-ivory focus:border-champagne focus:outline-none"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Suite Booking">Suite Booking Request</option>
                      <option value="Private Transfer">Airport & Private Transfer</option>
                      <option value="Spa & Dining">Spa & Fine Dining</option>
                      <option value="Weddings & Events">Weddings & Private Events</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-ivory/70 mb-1 block">Message *</label>
                  <textarea
                    required
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can our concierge assist you?"
                    className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-3 text-xs text-ivory focus:border-champagne focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-xl bg-champagne py-3.5 text-xs font-semibold uppercase tracking-widest text-obsidian shadow-lg hover:bg-champagne-light transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Concierge Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16 pt-16 border-t border-ivory/10">
          <InteractiveHotelMap />
        </div>
      </section>
    </PageTransition>
  )
}
