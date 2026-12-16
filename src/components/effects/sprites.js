/**
 * Little pictures that are drawn once and then reused by the snowfall and the
 * transitions. This is much faster than drawing every shape on every frame.
 */

const SPRITE_SIZE = 64

export function createSprite(draw, size = SPRITE_SIZE) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.translate(size / 2, size / 2)
  draw(ctx, size / 2)
  return canvas
}

export function drawSoftDot(ctx, r) {
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r)
  glow.addColorStop(0, 'rgba(255,255,255,1)')
  glow.addColorStop(0.45, 'rgba(248,252,255,0.85)')
  glow.addColorStop(1, 'rgba(240,248,255,0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(0, 0, r, 0, Math.PI * 2)
  ctx.fill()
}

/** A six-armed snowflake. */
export function drawCrystal(branchAt, branchLength, color = '#fbfdff') {
  return (ctx, r) => {
    ctx.strokeStyle = color
    ctx.lineWidth = r * 0.11
    ctx.lineCap = 'round'
    for (let arm = 0; arm < 6; arm += 1) {
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(0, -r * 0.9)
      for (const side of [-1, 1]) {
        ctx.moveTo(0, -r * branchAt)
        ctx.lineTo(side * r * branchLength, -r * (branchAt + branchLength))
      }
      ctx.stroke()
      ctx.rotate(Math.PI / 3)
    }
  }
}

/** A four-pointed twinkle. */
export function drawSparkle(color) {
  return (ctx, r) => {
    const waist = r * 0.12
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(0, -r)
    ctx.quadraticCurveTo(waist, -waist, r, 0)
    ctx.quadraticCurveTo(waist, waist, 0, r)
    ctx.quadraticCurveTo(-waist, waist, -r, 0)
    ctx.quadraticCurveTo(-waist, -waist, 0, -r)
    ctx.fill()
  }
}

/** A five-pointed star. */
export function drawStar(color) {
  return (ctx, r) => {
    ctx.fillStyle = color
    ctx.beginPath()
    for (let point = 0; point < 10; point += 1) {
      const radius = point % 2 ? r * 0.42 : r * 0.95
      const angle = (point * Math.PI) / 5 - Math.PI / 2
      ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius)
    }
    ctx.closePath()
    ctx.fill()
  }
}

/** A small round ornament with a highlight. */
export function drawBead(color) {
  return (ctx, r) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,0.65)'
    ctx.beginPath()
    ctx.arc(-r * 0.28, -r * 0.28, r * 0.2, 0, Math.PI * 2)
    ctx.fill()
  }
}
