import { createConfetti, drawFlash } from './confetti.js'
import { progress, easeOut } from '../../utils.js'

/**
 * The present pops: a flash, two golden rings and confetti.
 * Unlike the intro burst it never covers the screen, so you can watch
 * one present turn into three.
 */
export function createUnwrapScene({ reveal, origin }) {
  const confetti = createConfetti(120)

  return function draw(ctx, time, width, height) {
    const x = origin?.x ?? width / 2
    const y = origin?.y ?? height / 2
    const size = Math.min(width, height)

    drawFlash(ctx, x, y, time)

    for (const delay of [0, 140]) {
      const p = progress(time, delay, 650)
      if (p <= 0 || p >= 1) continue
      ctx.globalAlpha = 1 - p
      ctx.strokeStyle = '#e4c98c'
      ctx.lineWidth = 12 * (1 - p)
      ctx.beginPath()
      ctx.arc(x, y, easeOut(p) * size * 0.62, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.globalAlpha = 1

    confetti(ctx, { x, y, time, reach: size * 0.75, alpha: 1 - progress(time, reveal - 600, 550) })
  }
}
