import { useEffect, useRef } from 'react'
import { fitCanvas } from '../../utils.js'

/**
 * Plays an animated "scene" on a full-screen canvas.
 * A scene is a function that draws one frame: draw(ctx, time, width, height).
 */
export default function CanvasTransition({ createScene, cover, reveal, origin }) {
  const canvasRef = useRef(null)
  const originX = origin?.x
  const originY = origin?.y

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const draw = createScene({
      cover,
      reveal,
      origin: originX === undefined ? undefined : { x: originX, y: originY },
    })
    const started = performance.now()
    let frame = 0

    function loop() {
      const { width, height } = fitCanvas(canvas, ctx)
      ctx.clearRect(0, 0, width, height)

      const time = performance.now() - started
      draw(ctx, time, width, height)
      if (time < cover + reveal) frame = requestAnimationFrame(loop)
    }

    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [createScene, cover, reveal, originX, originY])

  return <canvas ref={canvasRef} className="transition__canvas" />
}
