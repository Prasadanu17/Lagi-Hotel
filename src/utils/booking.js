import { siteConfig } from '../config/siteConfig'

/**
 * Builds the booking destination URL.
 * If VITE_EZEE_BOOKING_URL is configured, redirects to the eZee PMS booking engine
 * carrying over check-in, check-out, and guest parameters.
 * Otherwise falls back to the internal /book-now route.
 */
export function buildBookingUrl({ checkIn, checkOut, guests, roomType } = {}) {
  const ezeeBase = (siteConfig.ezeeBookingUrl || '').trim()
  if (ezeeBase && /^https?:\/\//i.test(ezeeBase)) {
    const url = new URL(ezeeBase)
    if (checkIn) {
      url.searchParams.set('checkIn', checkIn)
      url.searchParams.set('eZ_chkin', checkIn)
    }
    if (checkOut) {
      url.searchParams.set('checkOut', checkOut)
      url.searchParams.set('eZ_chkout', checkOut)
    }
    if (guests) url.searchParams.set('guests', String(guests))
    if (roomType) url.searchParams.set('roomType', roomType)
    return { external: true, url: url.toString() }
  }

  const params = new URLSearchParams()
  if (checkIn) params.set('checkIn', checkIn)
  if (checkOut) params.set('checkOut', checkOut)
  if (guests) params.set('guests', String(guests))
  if (roomType) params.set('roomType', roomType)
  const qs = params.toString()
  return { external: false, url: qs ? `/book-now?${qs}` : '/book-now' }
}
