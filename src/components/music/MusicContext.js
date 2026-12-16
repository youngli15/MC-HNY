import { createContext, useContext } from 'react'

export const MusicContext = createContext(null)

/**
 * The one music player for the whole website:
 *   const player = useMusic()
 * It keeps playing when the visitor moves between pages.
 */
export function useMusic() {
  const player = useContext(MusicContext)
  if (!player) {
    throw new Error('useMusic must be used inside <MusicProvider>.')
  }
  return player
}
