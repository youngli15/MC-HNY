import { createConfetti, drawFlash } from './confetti.js'
import { progress, easeInOut } from '../../utils.js'

/**
 * The Christmas "poof":
 *   1. a warm flash, and sparkles, stars, snowflakes and beads fly out
 *   2. three soft scalloped clouds (gold, cream, red) swell to cover the screen
 *   3. a window opens in the red cloud to show the next page,
 *      while the pieces drift down and fade away
 */

const GOLD = '#e4c98c'

/** A circle with round bumps along its edge, like a cartoon puff. */
function cloudPath(ctx, x, y, radius, turn) {
  const bumps = 14
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  for (let i = 0; i < bumps; i += 1) {
    const angle = turn + (i / bumps) * Math.PI * 2
    const bx = x + Math.cos(angle) * radius
    const by = y + Math.sin(angle) * radius
    ctx.moveTo(bx + radius * 0.2, by)
    ctx.arc(bx, by, radius * 0.2, 0, Math.PI * 2)
  }
}

const farthestCorner = (x, y, w, h) => Math.hypot(Math.max(x, w - x), Math.max(y, h - y))

export function createBurstScene({ cover, reveal, origin }) {
  const confetti = createConfetti(140)
  const total = cover + reveal

  return function draw(ctx, time, width, height) {
    const x = origin?.x ?? width / 2
    const y = origin?.y ?? height / 2
    const far = farthestCorner(x, y, width, height)
    const opening = progress(time, cover + 90, reveal * 0.78)

    // Clouds. The red one fills the screen before the page is swapped.
    if (opening < 1) {
      const clouds = [
        { color: GOLD, start: 0 },
        { color: '#f5e9d3', start: cover * 0.1 },
        { color: null, start: cover * 0.22 },
      ]
      clouds.forEach(({ color, start }, index) => {
        const radius = easeInOut(progress(time, start, cover * 0.6)) * far * 1.15
        if (radius <= 0) return
        if (color) {
          ctx.fillStyle = color
        } else {
          const red = ctx.createRadialGradient(x, y, 0, x, y, far * 1.2)
          red.addColorStop(0, '#c4333f')
          red.addColorStop(1, '#6f1520')
          ctx.fillStyle = red
        }
        cloudPath(ctx, x, y, radius, index * 0.2 + time * 0.0004)
        ctx.fill()
      })
    }

    // The window that reveals the next page, with a gold rim.
    if (opening > 0 && opening < 1) {
      const cx = width / 2
      const cy = height * 0.45
      const radius = easeInOut(opening) * farthestCorner(cx, cy, width, height) * 1.08
      ctx.fillStyle = GOLD
      cloudPath(ctx, cx, cy, radius + 7, time * -0.0005)
      ctx.fill()
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = '#000'
      cloudPath(ctx, cx, cy, radius, time * -0.0005)
      ctx.fill()
      ctx.globalCompositeOperation = 'source-over'
    }

    drawFlash(ctx, x, y, time)
    confetti(ctx, { x, y, time, reach: far, alpha: 1 - progress(time, total - 650, 600) })
  }
}
