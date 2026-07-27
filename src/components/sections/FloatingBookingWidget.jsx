import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarDays, Users, BedDouble } from 'lucide-react'
import { ROOM_TYPES } from '../../data/rooms'

/**
 * Cinematic, glassmorphic quick-booking widget shown over the hero.
 * Passes selections to /book-now via URL search params so the full
 * booking form arrives pre-filled.
 */
export default function FloatingBookingWidget() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomType: ROOM_TYPES[0],
  })

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const params = new URLSearchParams(form)
    navigate(`/book-now?${params.toString()}`)
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.1 }}
      className="mx-auto mt-10 grid w-full max-w-4xl grid-cols-2 gap-4 rounded-2xl border border-ivory/15 bg-ivory/5 p-5 backdrop-blur-xl sm:p-6 md:grid-cols-4 lg:grid-cols-5"
    >
      <Field label="Check-In" icon={<CalendarDays size={16} />}>
        <input
          type="date"
          name="checkIn"
          required
          value={form.checkIn}
          onChange={handleChange}
          className="w-full bg-transparent text-sm text-ivory outline-none [color-scheme:dark]"
        />
      </Field>

      <Field label="Check-Out" icon={<CalendarDays size={16} />}>
        <input
          type="date"
          name="checkOut"
          required
          value={form.checkOut}
          onChange={handleChange}
          className="w-full bg-transparent text-sm text-ivory outline-none [color-scheme:dark]"
        />
      </Field>

      <Field label="Guests" icon={<Users size={16} />}>
        <select
          name="guests"
          value={form.guests}
          onChange={handleChange}
          className="w-full bg-transparent text-sm text-ivory outline-none"
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n} className="bg-obsidian">
              {n} {n === 1 ? 'Guest' : 'Guests'}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Room Type" icon={<BedDouble size={16} />} className="col-span-2 md:col-span-1">
        <select
          name="roomType"
          value={form.roomType}
          onChange={handleChange}
          className="w-full bg-transparent text-sm text-ivory outline-none"
        >
          {ROOM_TYPES.map((type) => (
            <option key={type} value={type} className="bg-obsidian">
              {type}
            </option>
          ))}
        </select>
      </Field>

      <button
        type="submit"
        className="col-span-2 rounded-xl bg-champagne px-6 py-3 text-xs uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:bg-champagne-light md:col-span-4 lg:col-span-1"
      >
        Check Availability
      </button>
    </motion.form>
  )
}

function Field({ label, icon, children, className = '' }) {
  return (
    <div className={`flex flex-col gap-1.5 border-ivory/10 px-1 sm:border-r sm:px-4 last:border-none ${className}`}>
      <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/50">
        {icon}
        {label}
      </span>
      {children}
    </div>
  )
}
