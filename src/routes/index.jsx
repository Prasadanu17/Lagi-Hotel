import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import RootLayout from '../layouts/RootLayout'
import Loader from '../components/ui/Loader'
import Home from '../pages/Home'
const About = lazy(() => import('../pages/About'))
const Rooms = lazy(() => import('../pages/Rooms'))
const RoomDetail = lazy(() => import('../pages/RoomDetail'))
const Travel = lazy(() => import('../pages/Travel'))
const TravelDetail = lazy(() => import('../pages/TravelDetail'))
const LiveConditions = lazy(() => import('../pages/LiveConditions'))
const Gallery = lazy(() => import('../pages/Gallery'))
const Contact = lazy(() => import('../pages/Contact'))
const NotFound = lazy(() => import('../pages/NotFound'))
const ExploreRinchenpong = lazy(() => import('../pages/ExploreRinchenpong'))

function withSuspense(Component) {
  return (
    <Suspense fallback={<Loader />}>
      <Component />
    </Suspense>
  )
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: withSuspense(About) },
      { path: '/rooms', element: withSuspense(Rooms) },
      { path: '/rooms/:slug', element: withSuspense(RoomDetail) },
      { path: '/travel', element: withSuspense(Travel) },
      { path: '/travel/:slug', element: withSuspense(TravelDetail) },
      {
        path: '/live-conditions',
        element:
          import.meta.env.VITE_ENABLE_LIVE_CONDITIONS === 'true' ? (
            withSuspense(LiveConditions)
          ) : (
            <Navigate to="/" replace />
          ),
      },
      { path: '/gallery', element: withSuspense(Gallery) },
      { path: '/contact', element: withSuspense(Contact) },
      { path: '/booking', element: <Navigate to="/contact" replace /> },
      { path: '/book-now', element: <Navigate to="/contact" replace /> },
      { path: '/explore-rinchenpong', element: withSuspense(ExploreRinchenpong) },
      { path: '/facilities', element: <Navigate to="/#facilities" replace /> },
      { path: '/dining', element: <Navigate to="/#dining" replace /> },
      { path: '/offers', element: <Navigate to="/#offers" replace /> },
      { path: '/faq', element: <Navigate to="/#faq" replace /> },
      { path: '*', element: withSuspense(NotFound) },
    ],
  },
])

export default function AppRouter() {
  return (
    <AnimatePresence mode="wait">
      <RouterProvider router={router} />
    </AnimatePresence>
  )
}
