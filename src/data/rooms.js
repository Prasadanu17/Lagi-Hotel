export const ROOMS = [
  {
    slug: 'heritage-suite',
    name: 'Heritage Suite',
    size: '68 m²',
    occupancy: '2 Adults',
    price: '₹28,000',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1600&auto=format&fit=crop',
    ],
    description:
      'Warm teak floors, a private reading nook, and a soaking tub facing the garden courtyard.',
    amenities: ['King Bed', 'Garden View', 'Soaking Tub', 'Private Balcony'],
  },
  {
    slug: 'ocean-view-room',
    name: 'Ocean View Room',
    size: '54 m²',
    occupancy: '2 Adults',
    price: '₹22,500',
    image:
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611048267451-e6ed903d4a38?q=80&w=1600&auto=format&fit=crop',
    ],
    description:
      'Floor-to-ceiling glass framing the horizon, with a daybed built for slow mornings.',
    amenities: ['Queen Bed', 'Ocean View', 'Daybed', 'Rain Shower'],
  },
  {
    slug: 'lagi-pool-villa',
    name: 'Lagi Pool Villa',
    size: '140 m²',
    occupancy: '4 Adults',
    price: '₹58,000',
    image:
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop',
    ],
    description:
      'A standalone villa with a private plunge pool, outdoor rain shower, and dedicated butler.',
    amenities: ['Private Pool', 'Butler Service', 'Outdoor Shower', 'Living Pavilion'],
  },
  {
    slug: 'penthouse-residence',
    name: 'Penthouse Residence',
    size: '210 m²',
    occupancy: '4 Adults',
    price: '₹95,000',
    image:
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=1600&auto=format&fit=crop',
    ],
    description:
      'The pinnacle of Lagi Hotel — a rooftop residence with panoramic views and a private terrace bar.',
    amenities: ['Panoramic Terrace', 'Private Bar', 'Dining Pavilion', 'Dedicated Concierge'],
  },
]

export const ROOM_TYPES = ROOMS.map((r) => r.name)
