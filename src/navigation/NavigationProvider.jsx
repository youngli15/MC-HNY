import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NavigationContext } from './NavigationContext.js'
import { SCREENS, FIRST_SCREEN } from './screens.js'
import { TRANSITIONS } from '../components/transitions/transitions.js'
import { prefersLessMotion } from '../utils.js'

/**
 * Keeps track of the current page and plays the transition between pages.
 * A transition covers the screen, the page is swapped while hidden,
 * and then the cover is removed.
 */
export function NavigationProvider({ children }) {
  const [screenId, setScreenId] = useState(FIRST_SCREEN)
  const [transition, setTransition] = useState(null) // { name, phase, origin }
  const [hasNavigated, setHasNavigated] = useState(false)
  const busy = useRef(false) // blocks double taps during a transition
  const timers = useRef([])

  useEffect(() => {
    const pending = timers.current
    return () => {
      pending.forEach(clearTimeout)
      busy.current = false
    }
  }, [])

  /**
   * goTo('letter')
   * goTo('password', { transition: 'burst', origin: { x: 120, y: 300 } })
   */
  const goTo = useCallback(
    (nextId, { transition: name = 'fade', origin } = {}) => {
      if (!SCREENS[nextId]) {
        console.warn(`Unknown screen "${nextId}". Check navigation/screens.js.`)
        return
      }
      if (busy.current || nextId === screenId) return

      const swap = () => {
        setScreenId(nextId)
        setHasNavigated(true)
      }

      let key = TRANSITIONS[name] ? name : 'fade'
      if (prefersLessMotion()) key = TRANSITIONS[key].calm ?? key
      const { cover, reveal } = TRANSITIONS[key]
      busy.current = true
      setTransition({ name: key, phase: 'cover', origin })

      timers.current.push(
        setTimeout(() => {
          swap()
          setTransition({ name: key, phase: 'reveal', origin })
          timers.current.push(
            setTimeout(() => {
              setTransition(null)
              busy.current = false
              timers.current.length = 0
            }, reveal),
          )
        }, cover),
      )
    },
    [screenId],
  )

  const goBack = useCallback(
    (options) => {
      const parent = SCREENS[screenId].back
      if (parent) goTo(parent, options)
    },
    [screenId, goTo],
  )

  const value = useMemo(
    () => ({
      screenId,
      transition,
      isTransitioning: transition !== null,
      hasNavigated,
      goTo,
      goBack,
    }),
    [screenId, transition, hasNavigated, goTo, goBack],
  )

  // On a phone, the Back swipe should step back inside the gift (letter → three gifts),
  // not leave the website and lose all progress.
  const backRef = useRef(goBack)
  useEffect(() => {
    backRef.current = goBack
  }, [goBack])

  useEffect(() => {
    try {
      window.history.pushState(null, '')
    } catch {
      return // some sandboxed previews do not allow this
    }
    const onBack = () => {
      window.history.pushState(null, '')
      backRef.current()
    }
    window.addEventListener('popstate', onBack)
    return () => window.removeEventListener('popstate', onBack)
  }, [])

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
}
