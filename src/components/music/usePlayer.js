import { useEffect, useRef, useState } from 'react'

// Pressing "previous" later than this restarts the song instead.
const RESTART_AFTER = 3 // seconds

/**
 * Everything needed to play a list of tracks (see MusicProvider, which uses this once).
 * `fileUrl(name)` gives the address of a song file (it comes from the unlocked vault).
 * Spread `audioProps` onto one <audio> element.
 * Nothing plays until the visitor presses something.
 */
export function usePlayer(tracks, fileUrl) {
  const audioRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [failed, setFailed] = useState(false)

  // Get the first song ready, and go quiet if the whole website closes.
  useEffect(() => {
    const audio = audioRef.current
    const url = fileUrl(tracks[0]?.file)
    if (url) audio.src = url
    return () => {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }
  }, [tracks])

  function play() {
    const audio = audioRef.current
    if (!audio.getAttribute('src')) return setFailed(true)
    if (audio.error) audio.load() // try the file again
    setFailed(false)
    audio.play().catch((error) => {
      // "AbortError" only means another song was chosen before this one started.
      if (error.name !== 'AbortError') setFailed(true)
    })
  }

  // Phones only allow sound that starts directly from a tap,
  // so the new song is set and started right here.
  function load(next, andPlay) {
    const audio = audioRef.current
    const url = fileUrl(tracks[next].file)
    audio.pause()
    if (url) audio.src = url
    else audio.removeAttribute('src')
    setIndex(next)
    setTime(0)
    setDuration(0)
    setFailed(!url)
    if (andPlay && url) play()
  }

  const wrap = (number) => (number + tracks.length) % tracks.length
  const isOn = () => !audioRef.current.paused

  function toggle() {
    if (isOn()) audioRef.current.pause()
    else play()
  }

  function seek(seconds) {
    audioRef.current.currentTime = seconds
    setTime(seconds)
  }

  const sync = () => setPlaying(!audioRef.current.paused)

  return {
    index,
    track: tracks[index],
    playing: playing && !failed,
    time,
    duration,
    failed: failed || !fileUrl(tracks[index]?.file),
    toggle,
    /** Tapping a song in the playlist: start it, or pause it if it is the current one. */
    select: (next) => (next === index ? toggle() : load(next, true)),
    // Skipping keeps playing if music was playing, and stays quiet if it was paused.
    next: () => load(wrap(index + 1), isOn()),
    previous: () => {
      if (audioRef.current.currentTime > RESTART_AFTER) seek(0)
      else load(wrap(index - 1), isOn())
    },
    seek,
    audioProps: {
      ref: audioRef,
      preload: 'metadata',
      onPlay: sync,
      onPause: sync,
      onEmptied: sync,
      onTimeUpdate: () => setTime(audioRef.current.currentTime),
      onDurationChange: () => {
        const length = audioRef.current.duration
        setDuration(Number.isFinite(length) ? length : 0)
      },
      // The next song follows by itself; after the last one it starts over.
      onEnded: () => load(wrap(index + 1), true),
      onError: () => {
        if (audioRef.current.getAttribute('src')) setFailed(true)
      },
    },
  }
}
