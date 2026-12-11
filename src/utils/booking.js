/**
 * Builds the contact page URL while carrying over booking search details.
 */
export function buildBookingUrl({ checkIn, checkOut, guests, roomType } = {}) {
  const params = new URLSearchParams()
  if (checkIn) params.set('checkIn', checkIn)
  if (checkOut) params.set('checkOut', checkOut)
  if (guests) params.set('guests', String(guests))
  if (roomType) params.set('roomType', roomType)
  const qs = params.toString()
  return qs ? `/contact?${qs}` : '/contact'
}
