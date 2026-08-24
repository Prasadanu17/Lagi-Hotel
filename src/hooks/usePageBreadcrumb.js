import { matchPath, useLocation, useParams } from 'react-router-dom'
import {
  DEFAULT_BREADCRUMB_IMAGE,
  NOT_FOUND_BREADCRUMB,
  STATIC_PAGE_BREADCRUMBS,
} from '../config/pageBreadcrumbs'
import { ROOMS } from '../data/rooms'
import { TRAVEL_DESTINATIONS } from '../data/travel'

export function usePageBreadcrumbMeta() {
  const { pathname } = useLocation()
  const params = useParams()

  if (pathname === '/') return null

  // Breadcrumb is rendered inside ExploreHero on this route.
  if (pathname === '/explore-rinchenpong') return null

  const roomMatch = matchPath({ path: '/rooms/:slug', end: true }, pathname)
  if (roomMatch?.params?.slug) {
    const room = ROOMS.find((r) => r.slug === roomMatch.params.slug)
    if (room) {
      return {
        eyebrow: 'Accommodations',
        title: room.name,
        subtitle: room.description,
        image: room.image || DEFAULT_BREADCRUMB_IMAGE,
        crumbs: [
          { label: 'Home', to: '/' },
          { label: 'Rooms', to: '/rooms' },
          { label: room.name },
        ],
      }
    }
  }

  const travelMatch = matchPath({ path: '/travel/:slug', end: true }, pathname)
  if (travelMatch?.params?.slug) {
    const destination = TRAVEL_DESTINATIONS.find((d) => d.slug === travelMatch.params.slug)
    if (destination) {
      return {
        eyebrow: destination.region,
        title: destination.name,
        subtitle: destination.description,
        image: destination.image || DEFAULT_BREADCRUMB_IMAGE,
        crumbs: [
          { label: 'Home', to: '/' },
          { label: 'Travel', to: '/travel' },
          { label: destination.name },
        ],
      }
    }
  }

  if (STATIC_PAGE_BREADCRUMBS[pathname]) {
    return STATIC_PAGE_BREADCRUMBS[pathname]
  }

  return NOT_FOUND_BREADCRUMB
}
