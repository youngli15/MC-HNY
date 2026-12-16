import { createSprite, drawSparkle } from '../effects/sprites.js'
import { random, pick, fitCanvas } from '../../utils.js'

/**
 * The little reaction to every tap: wrapping-paper crumbs that fall,
 * a few sparkles and a quick ring. The animation loop only runs while
 * something is on screen.
 */

const COLORS = ['#c4333f', '#e04b57', '#e4c98c', '#f5e9d3', '#fbfdff', '#3f8a69']
const MAX_PIECES = 150 // keeps very fast tapping smooth
const GRAVITY = 950
const RING_SECONDS = 0.32

export function createCrumbs(canvas) {
  const ctx = canvas.getContext('2d')
  const sparkle = createSprite(drawSparkle('#fff1bd'))
  let pieces = []
  let rings = []
  let frame = 0
  let previous = 0

  /** x, y: where on screen. big: a larger shower for milestones. */
  function burst(x, y, big = false) {
    const strength = big ? 1.6 : 1
    for (let i = 0; i < (big ? 36 : 9); i += 1) {
      pieces.push({
        x: x + random(-16, 16),
        y: y + random(-10, 10),
        vx: random(-170, 170) * strength,
        vy: random(-280, -40) * strength,
        size: random(5, 10),
        turn: random(0, Math.PI * 2),
        spin: random(-12, 12),
        color: pick(COLORS),
        isSparkle: i % 4 === 0,
        age: 0,
        life: random(0.55, 0.95),
      })
    }
    pieces = pieces.slice(-MAX_PIECES)
    rings.push({ x, y, age: 0, size: 46 * strength })

    if (!frame) {
      previous = performance.now()
      frame = requestAnimationFrame(loop)
    }
  }

  function loop(now) {
    const seconds = Math.min(Math.max(now - previous, 0) / 1000, 0.05)
    previous = now
    const { width, height } = fitCanvas(canvas, ctx)
    ctx.clearRect(0, 0, width, height)

    rings = rings.filter((ring) => (ring.age += seconds) < RING_SECONDS)
    for (const ring of rings) {
      const p = ring.age / RING_SECONDS
      ctx.globalAlpha = 1 - p
      ctx.strokeStyle = '#fff1bd'
      ctx.lineWidth = 4 * (1 - p)
      ctx.beginPath()
      ctx.arc(ring.x, ring.y, 10 + p * ring.size, 0, Math.PI * 2)
      ctx.stroke()
    }

    pieces = pieces.filter((piece) => (piece.age += seconds) < piece.life)
    for (const piece of pieces) {
      piece.vy += GRAVITY * seconds
      piece.x += piece.vx * seconds
      piece.y += piece.vy * seconds
      piece.turn += piece.spin * seconds

      const { size } = piece
      ctx.save()
      ctx.globalAlpha = Math.min(1, (piece.life - piece.age) * 4)
      ctx.translate(piece.x, piece.y)
      ctx.rotate(piece.turn)
      if (piece.isSparkle) {
        ctx.drawImage(sparkle, -size * 1.4, -size * 1.4, size * 2.8, size * 2.8)
      } else {
        // an uneven scrap of paper
        ctx.fillStyle = piece.color
        ctx.beginPath()
        ctx.moveTo(-size * 0.6, -size * 0.3)
        ctx.lineTo(size * 0.5, -size * 0.55)
        ctx.lineTo(size * 0.3, size * 0.5)
        ctx.lineTo(-size * 0.35, size * 0.35)
        ctx.fill()
      }
      ctx.restore()
    }

    frame = pieces.length || rings.length ? requestAnimationFrame(loop) : 0
  }

  return {
    burst,
    stop() {
      cancelAnimationFrame(frame)
      frame = 0
    },
  }
}
