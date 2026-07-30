import { createContext, useContext, useState } from 'react'
import toast from 'react-hot-toast'

const CompareContext = createContext()

export function CompareProvider({ children }) {
  const [compareList, setCompareList] = useState([])
  const [isCompareOpen, setIsCompareOpen] = useState(false)

  const toggleCompare = (roomSlug, roomName) => {
    setCompareList((prev) => {
      if (prev.includes(roomSlug)) {
        toast.success(`Removed "${roomName || 'Room'}" from comparison`, { id: 'compare-toast' })
        return prev.filter((slug) => slug !== roomSlug)
      } else {
        if (prev.length >= 3) {
          toast.error('You can compare up to 3 rooms at a time', { id: 'compare-toast' })
          return prev
        }
        toast.success(`Added "${roomName || 'Room'}" to comparison`, { id: 'compare-toast' })
        return [...prev, roomSlug]
      }
    })
  }

  const isCompared = (roomSlug) => compareList.includes(roomSlug)

  const clearCompare = () => {
    setCompareList([])
    setIsCompareOpen(false)
  }

  return (
    <CompareContext.Provider
      value={{
        compareList,
        toggleCompare,
        isCompared,
        clearCompare,
        isCompareOpen,
        setIsCompareOpen,
      }}
    >
      {children}
    </CompareContext.Provider>
  )
}

export function useCompare() {
  const context = useContext(CompareContext)
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider')
  }
  return context
}
