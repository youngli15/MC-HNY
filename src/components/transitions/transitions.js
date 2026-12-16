import { createBurstScene } from './burstScene.js'
import { createSnowFillScene } from './snowFillScene.js'
import { createUnwrapScene } from './unwrapScene.js'

/**
 * Every transition between pages. Times are in milliseconds.
 *   cover  time before the page is swapped
 *   reveal time to show the new page
 *   scene  (optional) animation drawn on a canvas
 *   calm   (optional) used instead when the device asks for less motion
 */
export const TRANSITIONS = {
  fade: { cover: 320, reveal: 420 },
  // Intro: the ornament pops and covers the screen.
  burst: { cover: 1050, reveal: 1250, scene: createBurstScene, calm: 'fade' },
  // Password: snowflakes fill the screen.
  snowfill: { cover: 2400, reveal: 1400, scene: createSnowFillScene, calm: 'fade' },
  // Present: a small pop that does not cover the screen.
  unwrap: { cover: 0, reveal: 1500, scene: createUnwrapScene, calm: 'fade' },
}
