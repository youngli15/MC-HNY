import { createContext, useContext } from 'react'

export const GiftsContext = createContext(null)

/**
 * Which gifts have been opened:
 *   const { unlocked, unlock } = useGifts()
 */
export function useGifts() {
  const gifts = useContext(GiftsContext)
  if (!gifts) {
    throw new Error('useGifts must be used inside <GiftsProvider>.')
  }
  return gifts
}
