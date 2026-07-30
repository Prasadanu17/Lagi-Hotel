import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar as CalendarIcon, Users, BedDouble, Search } from 'lucide-react'
import { ROOM_TYPES } from '../../data/rooms'

export default function SmartBookingWidget({ className = '', compact = false }) {
  const navigate = useNavigate()

  // Default dates: Today + 2 days
  const today = new Date().toISOString().split('T')[0]
  const dayAfter = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

  const [checkIn, setCheckIn] = useState(today)
  const [checkOut, setCheckOut] = useState(dayAfter)
  const [guests, setGuests] = useState(2)
  const [roomType, setRoomType] = useState('All')

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests: guests.toString(),
      type: roomType,
    })
    navigate(`/rooms?${params.toString()}`)
  }

  return (
    <form
      onSubmit={handleSearch}
      className={`rounded-2xl sm:rounded-3xl border border-champagne/30 bg-obsidian-soft/90 p-4 sm:p-6 backdrop-blur-xl shadow-2xl shadow-black/80 ${className}`}
    >
      <div className={`grid gap-4 ${compact ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'} items-end`}>
        {/* Check-In */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] uppercase tracking-widest text-champagne flex items-center gap-1.5 font-medium">
            <CalendarIcon size={14} /> Check-In
          </label>
          <input
            type="date"
            min={today}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full rounded-xl border border-ivory/15 bg-charcoal px-3.5 py-3 text-xs sm:text-sm text-ivory focus:border-champagne focus:outline-none transition-colors"
          />
        </div>

        {/* Check-Out */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] uppercase tracking-widest text-champagne flex items-center gap-1.5 font-medium">
            <CalendarIcon size={14} /> Check-Out
          </label>
          <input
            type="date"
            min={checkIn || today}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full rounded-xl border border-ivory/15 bg-charcoal px-3.5 py-3 text-xs sm:text-sm text-ivory focus:border-champagne focus:outline-none transition-colors"
          />
        </div>

        {/* Guests */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] uppercase tracking-widest text-champagne flex items-center gap-1.5 font-medium">
            <Users size={14} /> Guests
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full rounded-xl border border-ivory/15 bg-charcoal px-3.5 py-3 text-xs sm:text-sm text-ivory focus:border-champagne focus:outline-none transition-colors"
          >
            <option value={1}>1 Guest (Solo)</option>
            <option value={2}>2 Guests (Couple)</option>
            <option value={3}>3 Guests (Suite)</option>
            <option value={4}>4 Guests (Family Villa)</option>
            <option value={6}>6+ Guests (Penthouse)</option>
          </select>
        </div>

        {/* Room Preference */}
        {!compact && (
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] uppercase tracking-widest text-champagne flex items-center gap-1.5 font-medium">
              <BedDouble size={14} /> Category
            </label>
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="w-full rounded-xl border border-ivory/15 bg-charcoal px-3.5 py-3 text-xs sm:text-sm text-ivory focus:border-champagne focus:outline-none transition-colors"
            >
              {ROOM_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type === 'All' ? 'All Suite Categories' : type}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Search CTA */}
        <div className="flex flex-col justify-end">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-champagne via-champagne-light to-champagne px-5 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-widest text-obsidian shadow-lg shadow-champagne/15 hover:shadow-champagne/30 active:scale-95 transition-all"
          >
            <Search size={16} />
            <span>Check Availability</span>
          </button>
        </div>
      </div>
    </form>
  )
}
