import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import GlobalSearchModal from '../components/common/GlobalSearchModal'
import MobileStickyBar from '../components/common/MobileStickyBar'
import FloatingActions from '../components/common/FloatingActions'
import RoomComparisonModal from '../components/rooms/RoomComparisonModal'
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
            background: '#16140f',
            color: '#f7f3ec',
            border: '1px solid rgba(201,162,77,0.3)',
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
      <GlobalSearchModal />
      <MobileStickyBar />
      <FloatingActions />
      <RoomComparisonModal />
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
