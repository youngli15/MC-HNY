import { useEffect, useRef } from 'react'
import { createSnow } from './snowEngine.js'
import './Snowfall.css'

/**
 * Placed once in AppLayout, so it keeps falling while pages change.
 */
export default function Snowfall({ density = 1 }) {
  const backRef = useRef(null)
  const frontRef = useRef(null)

  useEffect(() => createSnow(backRef.current, frontRef.current, { density }), [density])

  return (
    <>
      <canvas ref={backRef} className="snow snow--back" aria-hidden="true" />
      <canvas ref={frontRef} className="snow snow--front" aria-hidden="true" />
    </>
  )
}
