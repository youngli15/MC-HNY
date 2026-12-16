import { useEffect, useState } from 'react'
import { MusicContext } from './MusicContext.js'
import { usePlayer } from './usePlayer.js'
import { useVault } from '../../vault/VaultContext.js'

/**
 * Holds the music player (and its one <audio> element) above every page,
 * so the music keeps playing while the visitor reads the letter or looks at photos.
 */
const NO_TRACKS = []

export function MusicProvider({ children }) {
  const { data, url } = useVault()
  const player = usePlayer(data?.music.tracks ?? NO_TRACKS, (name) => url('music', name))
  const { track, playing, toggle, next, previous } = player

  // Has the visitor ever started the music? (Decides when the small controller appears.)
  const [started, setStarted] = useState(false)
  useEffect(() => {
    if (playing) setStarted(true)
  }, [playing])

  // Song name and buttons on the phone's lock screen
  useEffect(() => {
    if (!started || !('mediaSession' in navigator) || !track) return
    const cover = url('music', track.cover)
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: track.artist ?? '',
      artwork: cover ? [{ src: new URL(cover, window.location.href).href }] : [],
    })
    navigator.mediaSession.setActionHandler('play', toggle)
    navigator.mediaSession.setActionHandler('pause', toggle)
    navigator.mediaSession.setActionHandler('nexttrack', next)
    navigator.mediaSession.setActionHandler('previoustrack', previous)
  })

  return (
    <MusicContext.Provider value={{ ...player, started }}>
      {children}
      <audio {...player.audioProps} />
    </MusicContext.Provider>
  )
}
