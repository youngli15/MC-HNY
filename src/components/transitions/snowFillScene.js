import { createSprite, drawCrystal } from '../effects/sprites.js'
import { random, pick, progress, easeOut, easeInOut } from '../../utils.js'

/**
 * Snow gradually fills the screen:
 *   1. snowflakes swirl in, more and more of them
 *   2. soft snow piles up from the bottom until everything is white
 *   3. the white melts away to show the next page while the last flakes fall
 */

const SNOW_RGB = '238,246,247'
const FLAKES = 220

function createPuffSprite() {
  return createSprite((ctx, r) => {
    const soft = ctx.createRadialGradient(0, 0, 0, 0, 0, r)
    soft.addColorStop(0, `rgba(${SNOW_RGB},1)`)
    soft.addColorStop(0.62, `rgba(${SNOW_RGB},0.96)`)
    soft.addColorStop(1, `rgba(${SNOW_RGB},0)`)
    ctx.fillStyle = soft
    ctx.fillRect(-r, -r, r * 2, r * 2)
  }, 128)
}

// Soft snow, placed on a loose grid so that no gaps are left.
function createPuffs(columns, rows) {
  const puffs = []
  for (let row = 0; row <= rows; row += 1) {
    for (let column = 0; column <= columns; column += 1) {
      const y = (row + random(-0.35, 0.35)) / rows
      puffs.push({
        x: (column + random(-0.35, 0.35)) / columns,
        y,
        size: random(2.1, 2.8),
        // Lower puffs arrive first, so the snow appears to pile up.
        order: Math.min(1, Math.max(0, (1 - y) * 0.7 + random(0, 0.3))),
        sway: random(0, Math.PI * 2),
      })
    }
  }
  return puffs.sort((a, b) => a.order - b.order)
}

export function createSnowFillScene({ cover, reveal }) {
  const puffSprite = createPuffSprite()
  const white = [drawCrystal(0.5, 0.26), drawCrystal(0.34, 0.2)].map((draw) => createSprite(draw, 96))
  // Blue-grey flakes stay visible once the background turns white.
  const blue = [drawCrystal(0.5, 0.26, '#8fb4bd'), drawCrystal(0.34, 0.2, '#a9c8cf')].map((draw) =>
    createSprite(draw, 96),
  )

  const flakes = Array.from({ length: FLAKES }, (_, index) => {
    const order = index / FLAKES
    return {
      sprite: pick(index % 3 === 0 ? blue : white),
      x: random(-0.05, 1.05),
      y: random(-0.1, 1),
      size: random(12, 30) + order ** 2 * random(10, 55), // later flakes are bigger
      start: Math.sqrt(order) * cover * 0.75, // few at first, then many
      fall: random(0.08, 0.22), // screen heights per second
      sway: random(6, 28),
      turn: random(0, Math.PI * 2),
      spin: random(-1.2, 1.2),
    }
  })

  let puffs = null

  return function draw(ctx, time, width, height) {
    const cell = Math.max(38, Math.min(width, height) / 8)
    puffs ??= createPuffs(Math.ceil(width / cell), Math.ceil(height / cell))

    const clearing = progress(time, cover + 140, reveal - 220)
    // A solid layer closes any last gaps just before the page is swapped.
    const solid = progress(time, cover * 0.74, cover * 0.18)

    if (solid < 1) {
      for (const puff of puffs) {
        const p = progress(time, cover * 0.12 + puff.order * cover * 0.52, cover * 0.3)
        if (p <= 0) continue
        const eased = easeOut(p)
        const size = cell * puff.size * (0.35 + 0.65 * eased)
        const px = puff.x * width + Math.sin(puff.sway + time * 0.002) * 10 * (1 - eased)
        const py = puff.y * height - (1 - eased) * height * 0.16
        ctx.globalAlpha = Math.min(1, p * 1.4)
        ctx.drawImage(puffSprite, px - size / 2, py - size / 2, size, size)
      }
    }

    const wash = clearing > 0 ? 1 - easeInOut(clearing) : solid
    if (wash > 0) {
      ctx.globalAlpha = wash
      ctx.fillStyle = `rgb(${SNOW_RGB})`
      ctx.fillRect(0, 0, width, height)
    }

    for (const flake of flakes) {
      const seconds = (time - flake.start) / 1000
      if (seconds <= 0) continue
      const rush = clearing * clearing * height * 0.35 // falls away at the end
      const px = flake.x * width + Math.sin(flake.turn + seconds * 1.6) * flake.sway
      const py = flake.y * height + flake.fall * height * seconds + rush
      const size = flake.size * easeOut(Math.min(1, seconds * 3))
      const alpha = Math.min(1, seconds * 3) * (1 - clearing)
      if (alpha <= 0 || py > height + size) continue

      ctx.save()
      ctx.globalAlpha = alpha
      ctx.translate(px, py)
      ctx.rotate(flake.turn + flake.spin * seconds)
      ctx.drawImage(flake.sprite, -size / 2, -size / 2, size, size)
      ctx.restore()
    }
    ctx.globalAlpha = 1
  }
}
