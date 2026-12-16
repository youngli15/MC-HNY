import { useRef } from 'react'

const SWIPE_PX = 45 // how far a finger must slide to count as a swipe

/**
 * Sideways swipes. Spread the result onto an element:
 *   <div {...useSwipe((step) => go(step))}>   step is 1 (swiped left) or -1 (swiped right)
 * The element also needs `touch-action: pan-y` in its CSS so the browser lets the swipe through.
 */
export function useSwipe(onSwipe) {
  const start = useRef(null)
  return {
    onPointerDown: (event) => { start.current = { x: event.clientX, y: event.clientY } },
    onPointerCancel: () => { start.current = null },
    onPointerUp: (event) => {
      const from = start.current
      start.current = null
      if (!from) return
      const dx = event.clientX - from.x
      const dy = event.clientY - from.y
      if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) onSwipe(dx < 0 ? 1 : -1)
    },
  }
}
