import { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('lagi_wishlist')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('lagi_wishlist', JSON.stringify(wishlist))
    } catch (e) {
      console.error('Failed to save wishlist to localStorage', e)
    }
  }, [wishlist])

  const toggleWishlist = (roomSlug, roomName) => {
    setWishlist((prev) => {
      const isSaved = prev.includes(roomSlug)
      if (isSaved) {
        toast.success(`Removed "${roomName || 'Room'}" from saved rooms`, { id: 'wishlist-toast' })
        return prev.filter((slug) => slug !== roomSlug)
      } else {
        toast.success(`Saved "${roomName || 'Room'}" to your wishlist`, { id: 'wishlist-toast' })
        return [...prev, roomSlug]
      }
    })
  }

  const isWishlisted = (roomSlug) => wishlist.includes(roomSlug)

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}
