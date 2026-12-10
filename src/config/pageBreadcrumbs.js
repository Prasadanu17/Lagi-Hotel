export const DEFAULT_BREADCRUMB_IMAGE = '/assets/hotel/facade/IMG_6854.jpg'

export const EXPLORE_RINCHENPONG_BREADCRUMB = {
  eyebrow: 'West Sikkim',
  title: 'Explore Rinchenpong',
  subtitle: 'Discover the beauty, culture and hidden gems of West Sikkim.',
  image: '/assets/sikkim/east/tsomgo-lake.jpg',
  crumbs: [
    { label: 'Home', to: '/' },
    { label: 'Travel', to: '/travel' },
    { label: 'Explore Rinchenpong' },
  ],
}

/** @typedef {{ label: string, to?: string }} BreadcrumbCrumb */
/** @typedef {{ eyebrow?: string, title: string, subtitle?: string, image?: string, crumbs: BreadcrumbCrumb[] }} PageBreadcrumbMeta */

/** @type {Record<string, PageBreadcrumbMeta>} */
export const STATIC_PAGE_BREADCRUMBS = {
  '/about': {
    eyebrow: 'Our Story',
    title: 'About Us',
    subtitle:
      'Located on iconic M.G. Marg in Gangtok, Hotel Golden Pagoda blends warm Himalayan hospitality with modern comfort and effortless access to all of Sikkim.',
    image: DEFAULT_BREADCRUMB_IMAGE,
    crumbs: [{ label: 'Home', to: '/' }, { label: 'About' }],
  },
  '/rooms': {
    eyebrow: 'Accommodations',
    title: 'Rooms & Suites',
    subtitle: 'Thoughtfully appointed rooms on M.G. Marg, Gangtok designed for serene Himalayan comfort.',
    image: '/assets/hotel/king-large/IMG_4827.jpg',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Rooms' }],
  },
  '/travel': {
    eyebrow: 'Regional Discovery',
    title: 'Explore Sikkim',
    subtitle:
      'Discover all 6 districts of Sikkim — sacred monasteries, alpine lakes, tea gardens, and mountain passes.',
    image: '/assets/sikkim/east/tsomgo-lake.jpg',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Travel' }],
  },
  '/gallery': {
    eyebrow: 'Visual Odyssey',
    title: 'Sanctuary Photo Gallery',
    subtitle: 'Explore the architecture, Himalayan vistas, and serene interiors of Hotel Golden Pagoda.',
    image: '/assets/hotel/facade/IMG_6854.jpg',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Gallery' }],
  },
  '/contact': {
    eyebrow: '24/7 Concierge Support',
    title: 'Contact Hotel Golden Pagoda',
    subtitle: 'We are at your service for room reservations, dining inquiries, and Sikkim travel assistance.',
    image: '/assets/hotel/facade/IMG_6873.jpg',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Contact' }],
  },
  '/booking': {
    eyebrow: 'Reservations',
    title: 'Book Your Stay',
    subtitle: 'Secure your sanctuary dates with our concierge team.',
    image: DEFAULT_BREADCRUMB_IMAGE,
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Booking' }],
  },
  '/book-now': {
    eyebrow: 'Direct Reservation',
    title: 'Reserve Your Sanctuary',
    subtitle: 'Instant booking inquiry with zero reservation fees and flexible cancellation.',
    image: DEFAULT_BREADCRUMB_IMAGE,
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Book Now' }],
  },
  '/dining': {
    eyebrow: 'Culinary Heritage',
    title: 'All-Day Dining & Rooftop Bar',
    subtitle: 'Warm Himalayan hospitality, all-day dining, and evening views above M.G. Marg.',
    image: '/assets/hotel/facade/IMG_6894.jpg',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Dining' }],
  },
  '/offers': {
    eyebrow: 'Special Curations',
    title: 'Offers & Escape Packages',
    subtitle: 'Seasonal Gangtok stays crafted for couples, families, and Himalayan explorers.',
    image: DEFAULT_BREADCRUMB_IMAGE,
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Offers' }],
  },
  '/faq': {
    eyebrow: 'Help & Knowledge Base',
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know about your stay, policies, and resort amenities.',
    image: DEFAULT_BREADCRUMB_IMAGE,
    crumbs: [{ label: 'Home', to: '/' }, { label: 'FAQ' }],
  },
  '/facilities': {
    eyebrow: 'World-Class Experience',
    title: 'Resort Facilities & Amenities',
    subtitle: 'Designed to nurture wellness, deep relaxation, culinary indulgence, and seamless security.',
    image: '/assets/hotel/facade/IMG_6873.jpg',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Facilities' }],
  },
  '/explore-rinchenpong': EXPLORE_RINCHENPONG_BREADCRUMB,
  '/live-conditions': {
    eyebrow: 'Live Advisory',
    title: 'Weather, Disaster & Road Conditions',
    subtitle: 'Live Sikkim district weather, highway updates, and official IMD & NDMA portals.',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=2000&auto=format&fit=crop',
    crumbs: [{ label: 'Home', to: '/' }, { label: 'Travel', to: '/travel' }, { label: 'Live Conditions' }],
  },
}

export const NOT_FOUND_BREADCRUMB = {
  eyebrow: 'Lost Path',
  title: 'Page Not Found',
  subtitle: 'The page you are looking for may have been moved or no longer exists.',
  image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2000&auto=format&fit=crop',
  crumbs: [{ label: 'Home', to: '/' }, { label: '404' }],
}
