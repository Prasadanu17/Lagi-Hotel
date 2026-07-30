import { createContext, useContext, useState, useEffect } from 'react'

const RecentlyViewedContext = createContext()

export function RecentlyViewedProvider({ children }) {
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      const saved = localStorage.getItem('lagi_recently_viewed')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('lagi_recently_viewed', JSON.stringify(recentlyViewed))
    } catch (e) {
      console.error('Failed to save recently viewed rooms to localStorage', e)
    }
  }, [recentlyViewed])

  const addRecentlyViewed = (roomSlug) => {
    if (!roomSlug) return
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((slug) => slug !== roomSlug)
      return [roomSlug, ...filtered].slice(0, 6)
    })
  }

  return (
    <RecentlyViewedContext.Provider value={{ recentlyViewed, addRecentlyViewed }}>
      {children}
    </RecentlyViewedContext.Provider>
  )
}

export function useRecentlyViewed() {
  const context = useContext(RecentlyViewedContext)
  if (!context) {
    throw new Error('useRecentlyViewed must be used within a RecentlyViewedProvider')
  }
  return context
}
