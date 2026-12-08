import { ROOMS } from '../data/rooms'
import { TRAVEL_DESTINATIONS } from '../data/travel'

// Central place for brand-level constants.
// Replace WEB3FORMS_ACCESS_KEY with a real key from https://web3forms.com before going live.
export const SITE = {
  name: 'Lagi Hotel',
  tagline: 'Where Stillness Meets Splendor',
  description:
    'Lagi Hotel is a sanctuary of quiet luxury — cinematic architecture, curated cuisine, and personal service set against the coastline.',
  phone: '+91 98765 43210',
  email: 'reservations@lagihotel.com',
  address: 'Lagi Coastal Reserve, Mandrem, Goa 403527, India',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29868.0!2d73.7!3d15.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDM2JzAwLjAiTiA3M8KwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1610000000000',
  hours: {
    frontDesk: '24/7',
    restaurant: '7:00 AM – 11:00 PM',
    spa: '9:00 AM – 9:00 PM',
  },
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
  ],
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'YOUR_WEB3FORMS_ACCESS_KEY',
}

export const ROOM_LINKS = ROOMS.map((room) => ({
  label: room.name,
  to: `/rooms/${room.slug}`,
  image: room.image,
  description: room.description,
}))

export const TRAVEL_LINKS = TRAVEL_DESTINATIONS.map((destination) => ({
  label: destination.name,
  to: `/travel/${destination.slug}`,
  image: destination.image,
  description: destination.region,
}))

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Rooms & Suites', to: '/rooms', dropdown: 'rooms' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Travel', to: '/travel', dropdown: 'travel' },
  { label: 'Contact', to: '/contact' },
]
