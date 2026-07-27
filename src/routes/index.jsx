import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import RootLayout from '../layouts/RootLayout'
import Loader from '../components/ui/Loader'

const Home = lazy(() => import('../pages/Home'))
const About = lazy(() => import('../pages/About'))
const Rooms = lazy(() => import('../pages/Rooms'))
const RoomDetail = lazy(() => import('../pages/RoomDetail'))
const Travel = lazy(() => import('../pages/Travel'))
const TravelDetail = lazy(() => import('../pages/TravelDetail'))
const Gallery = lazy(() => import('../pages/Gallery'))
const Contact = lazy(() => import('../pages/Contact'))
const BookNow = lazy(() => import('../pages/BookNow'))
const NotFound = lazy(() => import('../pages/NotFound'))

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
      { path: '/', element: withSuspense(Home) },
      { path: '/about', element: withSuspense(About) },
      { path: '/rooms', element: withSuspense(Rooms) },
      { path: '/rooms/:slug', element: withSuspense(RoomDetail) },
      { path: '/travel', element: withSuspense(Travel) },
      { path: '/travel/:slug', element: withSuspense(TravelDetail) },
      { path: '/gallery', element: withSuspense(Gallery) },
      { path: '/contact', element: withSuspense(Contact) },
      { path: '/book-now', element: withSuspense(BookNow) },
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
