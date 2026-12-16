import { useCallback, useMemo, useState } from 'react'
import { GiftsContext } from './GiftsContext.js'

/**
 * Remembers opened gifts while the website stays open.
 * Refreshing the browser wraps them all up again.
 */
export function GiftsProvider({ children }) {
  const [unlocked, setUnlocked] = useState([]) // ids, for example ['letter']

  const unlock = useCallback((id) => {
    setUnlocked((ids) => (ids.includes(id) ? ids : [...ids, id]))
  }, [])

  const value = useMemo(() => ({ unlocked, unlock }), [unlocked, unlock])

  return <GiftsContext.Provider value={value}>{children}</GiftsContext.Provider>
}
