import { useState } from 'react'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import FormField, { inputClasses } from '../ui/FormField'
import { validateRequired } from '../../utils/validation'
import { submitToWeb3Forms } from '../../services/web3forms'

const REQUIRED = ['name', 'email', 'message']

export default function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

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
      toast.error('Please complete the required fields.')
      return
    }

    setStatus('loading')
    const result = await submitToWeb3Forms(values, 'New Contact Message — Hotel Golden Pagoda')
    if (result.success) {
      setStatus('success')
      toast.success('Message sent. We\u2019ll be in touch shortly.')
      setValues({ name: '', email: '', phone: '', message: '' })
    } else {
      setStatus('idle')
      toast.error(result.message)
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-champagne/30 bg-champagne/5 p-10 text-center">
        <h3 className="font-display text-2xl text-champagne">Message Sent</h3>
        <p className="max-w-sm text-sm text-ivory/70">
          Thank you for reaching out. Our concierge team typically responds within a few hours.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="text-xs uppercase tracking-[0.2em] text-champagne hover:text-champagne-light"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FormField label="Full Name" error={errors.name}>
          <input name="name" value={values.name} onChange={handleChange} placeholder="Your name" className={inputClasses} />
        </FormField>
        <FormField label="Email" error={errors.email}>
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@email.com"
            className={inputClasses}
          />
        </FormField>
      </div>

      <FormField label="Phone (Optional)">
        <input
          type="tel"
          name="phone"
          value={values.phone}
          onChange={handleChange}
          placeholder="+91 98765 43210"
          className={inputClasses}
        />
      </FormField>

      <FormField label="Message" error={errors.message}>
        <textarea
          name="message"
          value={values.message}
          onChange={handleChange}
          rows={5}
          placeholder="How can we help?"
          className={`${inputClasses} resize-none`}
        />
      </FormField>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="flex items-center justify-center gap-2 self-start rounded-full bg-champagne px-8 py-4 text-xs uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:bg-champagne-light disabled:opacity-60"
      >
        {status === 'loading' && <Loader2 size={16} className="animate-spin" />}
        {status === 'loading' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  )
}
