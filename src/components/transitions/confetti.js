import { createSprite, drawBead, drawCrystal, drawSparkle, drawStar } from '../effects/sprites.js'
import { random, pick, progress, easeOut } from '../../utils.js'

/** The festive pieces and warm flash shared by both "pop" animations. */

const DRAG = 3 // higher = pieces slow down sooner
const GRAVITY = 150 // pixels per second, per second
const GOLD = '#e4c98c'
const SNOW = '#fbfdff'

const KINDS = [
  { share: 0.3, shapes: [drawSparkle(GOLD), drawSparkle(SNOW)], size: [12, 34] },
  { share: 0.18, shapes: [drawStar(GOLD), drawStar('#f5e9d3')], size: [10, 26] },
  { share: 0.28, shapes: [drawCrystal(0.5, 0.26), drawCrystal(0.34, 0.2)], size: [14, 38] },
  { share: 0.24, shapes: [drawBead('#c9a560'), drawBead('#e04b57'), drawBead('#3f8a69')], size: [7, 18] },
]

export function createConfetti(count) {
  const pieces = KINDS.flatMap(({ share, shapes, size }) => {
    const sprites = shapes.map((shape) => createSprite(shape))
    return Array.from({ length: Math.round(count * share) }, () => ({
      sprite: pick(sprites),
      size: random(...size),
      angle: random(0, Math.PI * 2),
      distance: random(0.12, 1.05), // compared with `reach`
      delay: random(0, 140),
      turn: random(0, Math.PI * 2),
      spin: random(-2.5, 2.5),
      twinkle: random(6, 12),
    }))
  })

  return function draw(ctx, { x, y, time, reach, alpha }) {
    if (alpha <= 0) return
    for (const piece of pieces) {
      const seconds = (time - piece.delay) / 1000
      if (seconds <= 0) continue
      const travel = (1 - Math.exp(-DRAG * seconds)) * piece.distance * reach
      const shimmer = 1 + 0.18 * Math.sin(seconds * piece.twinkle + piece.turn)
      const size = piece.size * easeOut(Math.min(1, seconds * 6)) * shimmer

      ctx.save()
      ctx.globalAlpha = alpha
      ctx.translate(
        x + Math.cos(piece.angle) * travel,
        y + Math.sin(piece.angle) * travel + 0.5 * GRAVITY * seconds ** 2,
      )
      ctx.rotate(piece.turn + piece.spin * seconds)
      ctx.drawImage(piece.sprite, -size / 2, -size / 2, size, size)
      ctx.restore()
    }
  }
}

export function drawFlash(ctx, x, y, time) {
  const p = progress(time, 0, 380)
  if (p >= 1) return
  const radius = 40 + easeOut(p) * 190
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius)
  glow.addColorStop(0, `rgba(255,250,232,${0.95 * (1 - p)})`)
  glow.addColorStop(1, 'rgba(255,228,160,0)')
  ctx.fillStyle = glow
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
}
