import { lazy, Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import MobileStickyBar from '../components/common/MobileStickyBar'
import FloatingActions from '../components/common/FloatingActions'
const GlobalSearchModal = lazy(() => import('../components/common/GlobalSearchModal'))
const RoomComparisonModal = lazy(() => import('../components/rooms/RoomComparisonModal'))
import { WishlistProvider } from '../context/WishlistContext'
import { RecentlyViewedProvider } from '../context/RecentlyViewedContext'
import { CompareProvider } from '../context/CompareContext'
import { SearchProvider } from '../context/SearchContext'
import { useLenis } from '../hooks/useLenis'
import { useScrollToTop } from '../hooks/useScrollToTop'
import PageBreadcrumb from '../components/layout/PageBreadcrumb'
import { usePageBreadcrumbMeta } from '../hooks/usePageBreadcrumb'

function LayoutInner() {
  useLenis()
  useScrollToTop()
  const breadcrumb = usePageBreadcrumbMeta()

  return (
    <div className="relative flex min-h-screen flex-col bg-obsidian text-ivory">
      <div className="grain-overlay" aria-hidden="true" />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#FAF7F2',
            color: '#332B28',
            border: '1px solid #DDD0C2',
          },
        }}
      />
      <Navbar />
      <main className="flex-1">
        {breadcrumb && <PageBreadcrumb {...breadcrumb} />}
        <Outlet />
      </main>
      <Footer />

      {/* Global Interactive Utilities */}
      <Suspense fallback={null}>
        <GlobalSearchModal />
        <RoomComparisonModal />
      </Suspense>
      <MobileStickyBar />
      <FloatingActions />
    </div>
  )
}

export default function RootLayout() {
  return (
    <WishlistProvider>
      <RecentlyViewedProvider>
        <CompareProvider>
          <SearchProvider>
            <LayoutInner />
          </SearchProvider>
        </CompareProvider>
      </RecentlyViewedProvider>
    </WishlistProvider>
  )
}
