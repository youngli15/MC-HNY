import { createSprite, drawSoftDot, drawCrystal } from './sprites.js'
import { random, pick, fitCanvas } from '../../utils.js'

/**
 * Draws falling snow on two canvases:
 *   back  small, distant flakes behind the page content
 *   front a few larger, soft flakes passing in front of it
 *
 * Each flake has a "depth" from 0 (far) to 1 (near) that sets its size,
 * speed and brightness. A flake that leaves the bottom comes back at the top
 * with new random values, so the pattern never visibly repeats.
 */

const AREA_PER_FLAKE = 6500 // screen pixels for each flake
const MIN_FLAKES = 55
const MAX_FLAKES = 180
const FRONT_DEPTH = 0.82

export function createSnow(backCanvas, frontCanvas, { density = 1 } = {}) {
  const layers = [backCanvas, frontCanvas].map((canvas) => ({
    canvas,
    ctx: canvas.getContext('2d'),
  }))
  const dot = createSprite(drawSoftDot)
  const crystals = [createSprite(drawCrystal(0.5, 0.26)), createSprite(drawCrystal(0.34, 0.2))]
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

  let width = 0
  let height = 0
  let flakes = []
  let frame = 0
  let previous = performance.now()
  let elapsed = random(0, 100) // starts the wind at a random moment

  function createFlake(startAbove) {
    const depth = Math.random() ** 1.7 // more far flakes than near ones
    const isCrystal = depth > 0.55 && Math.random() < 0.3
    const size = (2.5 + depth * 7) * random(0.85, 1.15) * (isCrystal ? 1.7 : 1)
    return {
      x: random(0, width),
      y: startAbove ? random(-height * 0.15, -size) : random(0, height),
      depth,
      size,
      sprite: isCrystal ? pick(crystals) : dot,
      isCrystal,
      fall: 16 + depth * 48 + random(-6, 6), // pixels per second
      sway: random(4, 18),
      swaySpeed: random(0.4, 1.3),
      phase: random(0, Math.PI * 2),
      angle: random(0, Math.PI * 2),
      spin: random(-0.5, 0.5),
      alpha: depth > FRONT_DEPTH ? random(0.4, 0.65) : 0.35 + depth * 0.55,
    }
  }

  function targetCount() {
    const base = Math.min(MAX_FLAKES, Math.max(MIN_FLAKES, (width * height) / AREA_PER_FLAKE))
    return Math.round(base * density * (motionQuery.matches ? 0.5 : 1))
  }

  function resize() {
    const nextWidth = backCanvas.clientWidth
    const nextHeight = backCanvas.clientHeight
    if (!nextWidth || !nextHeight) return

    // Keep existing flakes in proportion, so snow doesn't jump when a phone rotates.
    if (width && height) {
      for (const flake of flakes) {
        flake.x *= nextWidth / width
        flake.y *= nextHeight / height
      }
    }
    width = nextWidth
    height = nextHeight

    for (const { canvas, ctx } of layers) fitCanvas(canvas, ctx)

    const count = targetCount()
    if (flakes.length > count) flakes.length = count
    while (flakes.length < count) flakes.push(createFlake(false))
    draw()
  }

  function update(seconds) {
    const pace = motionQuery.matches ? 0.4 : 1
    elapsed += seconds
    // Two slow waves added together give uneven, natural-feeling gusts.
    const wind = Math.sin(elapsed * 0.13) * 11 + Math.sin(elapsed * 0.047 + 1.3) * 15

    for (let i = 0; i < flakes.length; i += 1) {
      const flake = flakes[i]
      const drift = Math.sin(elapsed * flake.swaySpeed + flake.phase) * flake.sway
      flake.x += (wind * (0.3 + flake.depth) + drift) * seconds * pace
      flake.y += flake.fall * seconds * pace
      flake.angle += flake.spin * seconds * pace

      if (flake.y > height + flake.size) {
        flakes[i] = createFlake(true)
        continue
      }
      // Leaving one side brings the flake back on the other.
      if (flake.x > width + flake.size) flake.x = -flake.size
      else if (flake.x < -flake.size) flake.x = width + flake.size
    }
  }

  function draw() {
    for (const { ctx } of layers) ctx.clearRect(0, 0, width, height)

    for (const flake of flakes) {
      const { ctx } = layers[flake.depth > FRONT_DEPTH ? 1 : 0]
      const half = flake.size / 2
      ctx.globalAlpha = flake.alpha
      if (flake.isCrystal) {
        ctx.save()
        ctx.translate(flake.x, flake.y)
        ctx.rotate(flake.angle)
        ctx.drawImage(flake.sprite, -half, -half, flake.size, flake.size)
        ctx.restore()
      } else {
        ctx.drawImage(flake.sprite, flake.x - half, flake.y - half, flake.size, flake.size)
      }
    }
  }

  function loop(now) {
    // Capped so flakes don't leap after the tab has been in the background.
    const seconds = Math.min((now - previous) / 1000, 0.05)
    previous = now
    update(seconds)
    draw()
    frame = requestAnimationFrame(loop)
  }

  const observer = new ResizeObserver(resize)
  observer.observe(backCanvas)
  motionQuery.addEventListener('change', resize)
  resize()
  frame = requestAnimationFrame(loop)

  return function stop() {
    cancelAnimationFrame(frame)
    observer.disconnect()
    motionQuery.removeEventListener('change', resize)
  }
}
