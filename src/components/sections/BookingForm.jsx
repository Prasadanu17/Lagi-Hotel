import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import FormField, { inputClasses } from '../ui/FormField'
import { ROOM_TYPES } from '../../data/rooms'
import { validateRequired } from '../../utils/validation'
import { submitToWeb3Forms } from '../../services/web3forms'

const REQUIRED = ['fullName', 'email', 'phone', 'checkIn', 'checkOut', 'guests', 'roomType']

export default function BookingForm() {
  const [searchParams] = useSearchParams()

  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    checkIn: searchParams.get('checkIn') || '',
    checkOut: searchParams.get('checkOut') || '',
    guests: searchParams.get('guests') || '2',
    roomType: searchParams.get('roomType') || ROOM_TYPES[0],
    specialRequest: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const validation = validateRequired(values, REQUIRED)
    if (Object.keys(validation).length) {
      setErrors(validation)
      toast.error('Please complete all required fields.')
      return
    }

    setStatus('loading')
    const result = await submitToWeb3Forms(values, `New Booking Request — ${SITEName(values)}`)
    if (result.success) {
      setStatus('success')
      toast.success('Booking request sent! Our team will confirm shortly.')
      setValues((prev) => ({ ...prev, fullName: '', email: '', phone: '', specialRequest: '' }))
    } else {
      setStatus('idle')
      toast.error(result.message)
    }
  }

  function SITEName(v) {
    return v.roomType
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-champagne/30 bg-champagne/5 p-10 text-center">
        <h3 className="font-display text-2xl text-champagne">Request Received</h3>
        <p className="max-w-sm text-sm text-ivory/70">
          Thank you for choosing Hotel Golden Pagoda. A reservations specialist will confirm your stay by email within 24 hours.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="text-xs uppercase tracking-[0.2em] text-champagne hover:text-champagne-light"
        >
          Make another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <FormField label="Full Name" error={errors.fullName}>
        <input
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          placeholder="Jane Doe"
          className={inputClasses}
        />
      </FormField>

      <FormField label="Email" error={errors.email}>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder="jane@email.com"
          className={inputClasses}
        />
      </FormField>

      <FormField label="Phone" error={errors.phone}>
        <input
          type="tel"
          name="phone"
          value={values.phone}
          onChange={handleChange}
          placeholder="+91 98765 43210"
          className={inputClasses}
        />
      </FormField>

      <FormField label="Guests" error={errors.guests}>
        <select name="guests" value={values.guests} onChange={handleChange} className={inputClasses}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? 'Guest' : 'Guests'}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Check-In" error={errors.checkIn}>
        <input type="date" name="checkIn" value={values.checkIn} onChange={handleChange} className={inputClasses} />
      </FormField>

      <FormField label="Check-Out" error={errors.checkOut}>
        <input type="date" name="checkOut" value={values.checkOut} onChange={handleChange} className={inputClasses} />
      </FormField>

      <FormField label="Room Type" error={errors.roomType} className="sm:col-span-2">
        <select name="roomType" value={values.roomType} onChange={handleChange} className={inputClasses}>
          {ROOM_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </FormField>

      <div className="sm:col-span-2">
        <FormField label="Special Requests">
          <textarea
            name="specialRequest"
            value={values.specialRequest}
            onChange={handleChange}
            rows={4}
            placeholder="Anniversary setup, dietary needs, early check-in…"
            className={`${inputClasses} resize-none`}
          />
        </FormField>
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="col-span-1 flex items-center justify-center gap-2 rounded-full bg-champagne px-8 py-4 text-xs uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:bg-champagne-light disabled:opacity-60 sm:col-span-2"
      >
        {status === 'loading' && <Loader2 size={16} className="animate-spin" />}
        {status === 'loading' ? 'Sending Request…' : 'Submit Booking Request'}
      </button>
    </form>
  )
}
