import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useLenis } from '../hooks/useLenis'
import { useScrollToTop } from '../hooks/useScrollToTop'

export default function RootLayout() {
  useLenis()
  useScrollToTop()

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
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
