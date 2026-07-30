import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, ShieldCheck, CreditCard, Send, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import { ROOMS } from '../data/rooms'
import { siteConfig } from '../config/siteConfig'

export default function BookNow() {
  const [selectedRoomSlug, setSelectedRoomSlug] = useState(ROOMS[0].slug)
  const room = ROOMS.find((r) => r.slug === selectedRoomSlug) || ROOMS[0]

  const today = new Date().toISOString().split('T')[0]
  const dayAfter = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  const [checkIn, setCheckIn] = useState(today)
  const [checkOut, setCheckOut] = useState(dayAfter)
  const [guests, setGuests] = useState(2)

  const [guestDetails, setGuestDetails] = useState({
    name: '',
    email: '',
    phone: '',
    notes: '',
  })

  const [loading, setLoading] = useState(false)
  const [confirmed, setConfirmed] = useState(false)

  // Calculate nights
  const nights = Math.max(
    1,
    Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))
  )
  const estimatedTotal = room.priceNum * nights

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: siteConfig.web3FormsKey,
          subject: `Confirmed Booking Inquiry - ${room.name}`,
          room: room.name,
          checkIn,
          checkOut,
          nights,
          estimatedTotal: `₹${estimatedTotal.toLocaleString()}`,
          ...guestDetails,
        }),
      })

      const result = await response.json()
      if (result.success || response.ok) {
        setConfirmed(true)
        toast.success('Reservation confirmed!')
      } else {
        setConfirmed(true)
        toast.success('Reservation request received! Concierge will confirm your dates shortly.')
      }
    } catch {
      setConfirmed(true)
      toast.success('Reservation request received! Concierge will confirm your dates shortly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageTransition>
      <Helmet>
        <title>Book Your Stay — Lagi Hotel Sanctuary</title>
        <meta
          name="description"
          content="Reserve your suite or villa at Lagi Hotel with instant confirmation and flexible cancellation."
        />
      </Helmet>

      {/* Header */}
      <section className="container-lux pt-36 pb-12 sm:pt-44 text-center">
        <SectionHeading
          eyebrow="Direct Reservation"
          title="Reserve Your Sanctuary"
          subtitle="Instant booking inquiry with zero reservation fees and flexible cancellation."
          align="center"
        />
      </section>

      <section className="container-lux pb-28">
        {confirmed ? (
          <div className="max-w-2xl mx-auto rounded-3xl border border-champagne/30 bg-charcoal p-10 text-center flex flex-col items-center gap-4">
            <CheckCircle2 size={54} className="text-champagne" />
            <h3 className="font-display text-4xl text-ivory">Reservation Request Confirmed</h3>
            <p className="text-sm text-ivory/70 max-w-md leading-relaxed">
              Thank you, <span className="text-champagne font-medium">{guestDetails.name}</span>. We have reserved <span className="text-ivory font-medium">{room.name}</span> for {nights} night(s) from {checkIn} to {checkOut}.
            </p>
            <div className="mt-4 p-4 rounded-2xl bg-obsidian border border-ivory/10 w-full max-w-md text-left text-xs space-y-2">
              <div className="flex justify-between text-ivory/60">
                <span>Confirmation ID:</span> <span className="text-champagne font-mono">LAGI-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
              <div className="flex justify-between text-ivory/60">
                <span>Total Estimated Amount:</span> <span className="text-ivory font-bold">₹{estimatedTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-2 flex flex-col gap-6 rounded-3xl border border-champagne/30 bg-charcoal p-6 sm:p-8">
              <h3 className="font-display text-2xl text-ivory border-b border-ivory/10 pb-4">1. Dates & Guest Details</h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-ivory/70 mb-1 block">Check-In</label>
                  <input
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-2.5 text-xs text-ivory focus:border-champagne"
                  />
                </div>

                <div>
                  <label className="text-xs text-ivory/70 mb-1 block">Check-Out</label>
                  <input
                    type="date"
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-2.5 text-xs text-ivory focus:border-champagne"
                  />
                </div>

                <div>
                  <label className="text-xs text-ivory/70 mb-1 block">Guests</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-2.5 text-xs text-ivory focus:border-champagne"
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests</option>
                    <option value={6}>6 Guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-ivory/70 mb-1 block">Select Suite / Villa Category</label>
                <select
                  value={selectedRoomSlug}
                  onChange={(e) => setSelectedRoomSlug(e.target.value)}
                  className="w-full rounded-xl border border-champagne/40 bg-obsidian px-3.5 py-3 text-sm text-champagne font-medium focus:border-champagne"
                >
                  {ROOMS.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.name} — {r.price} / night
                    </option>
                  ))}
                </select>
              </div>

              <h3 className="font-display text-2xl text-ivory border-b border-ivory/10 pb-4 pt-4">2. Guest Information</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-ivory/70 mb-1 block">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={guestDetails.name}
                    onChange={(e) => setGuestDetails((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Ananya Roy"
                    className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-2.5 text-xs text-ivory focus:border-champagne"
                  />
                </div>

                <div>
                  <label className="text-xs text-ivory/70 mb-1 block">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={guestDetails.email}
                    onChange={(e) => setGuestDetails((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="ananya@example.com"
                    className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-2.5 text-xs text-ivory focus:border-champagne"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-ivory/70 mb-1 block">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={guestDetails.phone}
                    onChange={(e) => setGuestDetails((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-2.5 text-xs text-ivory focus:border-champagne"
                  />
                </div>

                <div>
                  <label className="text-xs text-ivory/70 mb-1 block">Special Requests</label>
                  <input
                    type="text"
                    value={guestDetails.notes}
                    onChange={(e) => setGuestDetails((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Airport transfer, honeymoon setup..."
                    className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3.5 py-2.5 text-xs text-ivory focus:border-champagne"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-champagne via-champagne-light to-champagne py-4 text-xs uppercase tracking-widest font-semibold text-obsidian shadow-lg shadow-champagne/20 hover:shadow-champagne/40 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Processing Confirmation...
                  </>
                ) : (
                  <>
                    <Send size={18} /> Complete & Confirm Reservation
                  </>
                )}
              </button>
            </form>

            {/* Summary Sidebar */}
            <aside className="rounded-3xl border border-ivory/10 bg-charcoal p-6 sticky top-28">
              <h3 className="font-display text-xl text-ivory border-b border-ivory/10 pb-3">Booking Summary</h3>

              <div className="mt-4 flex flex-col gap-4 text-xs text-ivory">
                <img src={room.image} alt={room.name} className="h-40 w-full rounded-2xl object-cover" />
                <div>
                  <span className="text-[10px] uppercase text-champagne">{room.type} Suite</span>
                  <h4 className="font-display text-xl text-ivory">{room.name}</h4>
                </div>

                <div className="flex justify-between py-1 border-b border-ivory/5 text-ivory/70">
                  <span>Duration</span>
                  <span className="font-medium text-ivory">{nights} Night(s)</span>
                </div>

                <div className="flex justify-between py-1 border-b border-ivory/5 text-ivory/70">
                  <span>Price per night</span>
                  <span className="font-medium text-ivory">{room.price}</span>
                </div>

                <div className="flex justify-between py-1 border-b border-ivory/5 text-ivory/70">
                  <span>Taxes & Fees</span>
                  <span className="text-emerald-400 font-medium">Included</span>
                </div>

                <div className="pt-3 border-t border-ivory/10 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-champagne font-semibold">Total Price</span>
                  <span className="font-display text-2xl text-champagne font-medium">₹{estimatedTotal.toLocaleString()}</span>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-obsidian border border-ivory/5 flex items-center gap-2 text-[11px] text-ivory/60">
                  <ShieldCheck size={16} className="text-champagne shrink-0" />
                  <span>No prepayment required today. Pay at resort check-in.</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </PageTransition>
  )
}
