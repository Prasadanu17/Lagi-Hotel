import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle2, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import PageTransition from '../components/layout/PageTransition'
import { slideInLeft, slideInRight, VIEWPORT_REPLAY } from '../animations/variants'
import { siteConfig } from '../config/siteConfig'
import { SITE } from '../constants/site'
import { submitToWeb3Forms } from '../services/web3forms'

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
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in your name, email, and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      toast.error('Please enter a valid email address.')
      return
    }
    if (formData.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(formData.phone.trim())) {
      toast.error('Please enter a valid phone number.')
      return
    }
    setLoading(true)

    const result = await submitToWeb3Forms(
      formData,
      `New Contact Message — ${formData.subject || 'General Inquiry'}`
    )

    setLoading(false)
    if (result.success) {
      setSubmitted(true)
      toast.success('Message sent to Concierge!')
    } else {
      toast.error(result.message)
    }
  }

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`

  return (
    <PageTransition>
      <Helmet>
        <title>Contact Concierge — Hotel Golden Pagoda</title>
        <meta
          name="description"
          content="Get in touch with Hotel Golden Pagoda Concierge for reservations, private transfers, and special requests."
        />
      </Helmet>

      <section className="container-lux pb-28 pt-4 overflow-x-clip">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Contact Details Column */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            variants={slideInLeft}
            className="flex flex-col gap-6 rounded-3xl border border-ivory/10 bg-charcoal p-8"
          >
            <h3 className="font-display text-2xl text-ivory">Concierge Desk</h3>
            <p className="text-xs leading-relaxed text-ivory/70">
              Our hospitality team is available round-the-clock to assist with your stay.
            </p>

            <div className="mt-4 flex flex-col gap-5 border-t border-ivory/10 pt-6 text-xs text-ivory">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-champagne shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-ivory">Hotel Address</span>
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
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_REPLAY}
            variants={slideInRight}
            className="lg:col-span-2 rounded-3xl border border-champagne/30 bg-charcoal p-8"
          >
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
                    <label htmlFor="contact-subject" className="text-xs text-ivory/75 mb-1 block">Subject</label>
                    <select
                      id="contact-subject"
                      name="subject"
                      aria-label="Inquiry Subject"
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
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#800020] py-3.5 text-xs font-semibold uppercase tracking-widest text-white shadow-lg hover:bg-[#5C1025] transition-all disabled:opacity-50"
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
          </motion.div>
        </div>

        {/* Embedded Google Map */}
        <div className="mt-16 pt-16 border-t border-ivory/10">
          <div className="overflow-hidden rounded-3xl border border-champagne/30 bg-charcoal p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-champagne">Google Maps</span>
                <h3 className="font-display text-2xl text-ivory">M.G. Marg, Gangtok Location</h3>
              </div>
              <span className="text-xs text-ivory/75">{siteConfig.address}</span>
            </div>
            <div className="overflow-hidden rounded-2xl border border-ivory/10 h-72 sm:h-96">
              <iframe
                title="Hotel Golden Pagoda M.G. Marg Gangtok Map"
                src={SITE.mapEmbed}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Privacy Policy */}
        <div
          id="privacy-policy"
          className="mt-16 pt-16 border-t border-ivory/10 rounded-3xl border border-ivory/10 bg-charcoal/60 p-8 sm:p-10"
        >
          <span className="text-[11px] uppercase tracking-[0.25em] text-champagne">Legal &amp; Trust</span>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl text-ivory">Privacy Policy</h3>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed text-ivory/70">
            <div>
              <h4 className="font-semibold text-ivory mb-1.5">Guest &amp; Inquiry Data</h4>
              <p>
                Information submitted through our booking or concierge inquiry forms (name, email, phone number, and stay dates) is used solely to respond to reservations and guest requests at {siteConfig.name}.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-ivory mb-1.5">Third-Party Processing</h4>
              <p>
                Form inquiries are transmitted securely via Web3Forms over HTTPS/TLS. Room reservations and payment processing are handled exclusively by our authorized PMS booking engine.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-ivory mb-1.5">Data Protection &amp; Contact</h4>
              <p>
                We never sell or rent guest data. For data access, correction, or deletion requests, email{' '}
                <a href={`mailto:${siteConfig.email}`} className="text-champagne hover:underline">
                  {siteConfig.email}
                </a>{' '}
                or call {siteConfig.phoneFormatted}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
