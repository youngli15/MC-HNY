/** Small helpers shared across the website. */

export const random = (min, max) => min + Math.random() * (max - min)
export const pick = (list) => list[Math.floor(Math.random() * list.length)]

/** Where `time` sits between `start` and `start + duration`, as 0 to 1. */
export const progress = (time, start, duration) =>
  Math.min(1, Math.max(0, (time - start) / duration))

export const easeOut = (p) => 1 - (1 - p) ** 3
export const easeInOut = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2)

export const prefersLessMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Matches a canvas to its size on screen and returns that size.
 * Sharpness is capped at 1.5x, which keeps animations smooth on phones.
 */
export function fitCanvas(canvas, ctx) {
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  const scale = Math.min(window.devicePixelRatio || 1, 1.5)
  const pixelWidth = Math.round(width * scale)
  const pixelHeight = Math.round(height * scale)

  // Setting the size clears the canvas, so only do it when it changes.
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth
    canvas.height = pixelHeight
  }
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  return { width, height }
}

/** fill('Page {page} of {total}', { page: 2, total: 6 }) gives 'Page 2 of 6'. */
export const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key])
