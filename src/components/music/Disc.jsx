import { useVault } from '../../vault/VaultContext.js'
import './Disc.css'

// Colors for the drawn artwork, used when a track has no cover picture.
// Each is [sky top, sky bottom, roof].
const SCENES = [
  ['#0d2f3d', '#2f7468', '#a9222f'],
  ['#3d0f1c', '#b0413c', '#215440'],
  ['#14213f', '#52729c', '#8f2531'],
]

// [x, y, size] of the painted snow
const FLAKES = [
  [38, 62, 2.4], [62, 38, 1.6], [88, 20, 2], [58, 90, 1.4], [28, 100, 1.8], [96, 52, 1.2],
  [172, 96, 2.2], [150, 70, 1.4], [120, 26, 1.5], [182, 128, 1.6], [20, 132, 1.2], [108, 62, 2],
]

function Scene({ number }) {
  const [top, bottom, roof] = SCENES[number % SCENES.length]
  const id = `disc-sky-${number % SCENES.length}`

  return (
    <svg className="disc__art" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.8" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${id})`} />
      <circle cx="144" cy="48" r="23" fill="#fff0c4" />
      <circle cx="136" cy="41" r="5" fill="#f1d99a" />
      <circle cx="153" cy="56" r="3.5" fill="#f1d99a" />
      {FLAKES.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff" opacity="0.85" />
      ))}
      <path d="M0 132Q45 104 96 128T200 118V200H0Z" fill="#a9c4c8" />
      {/* cabin with a lit window */}
      <path d="M44 128h40v28H44z" fill="#5b3524" />
      <path d="M38 131 64 107l26 24z" fill={roof} />
      <path d="M38 131 64 107l26 24-5 2-21-18-21 18z" fill="#fbfdff" />
      <path d="M52 138h12v11H52z" fill="#ffd978" />
      <path d="M70 141h9v15h-9z" fill="#2b1710" />
      {/* pines */}
      <path d="m146 104 14 22h-7l13 20h-9l12 20h-46l12-20h-9l13-20h-7z" fill="#0f3326" />
      <path d="m173 128 10 16h-5l9 15h-28l9-15h-5z" fill="#174634" />
      <path d="M0 166Q60 142 118 164T200 158V200H0Z" fill="#e8f1f1" />
    </svg>
  )
}

/**
 * A compact disc. The picture turns while `spinning`;
 * the light reflections stay still, like on a real disc.
 *   cover   (optional) file name of a picture in src/assets/music
 *   number  which drawn picture to use when there is no cover
 */
export default function Disc({ cover, number, spinning }) {
  const { url } = useVault()
  const picture = cover && url('music', cover)

  return (
    <div className={spinning ? 'disc disc--spinning' : 'disc'} aria-hidden="true">
      {/* key: a new track makes the disc drop in again */}
      <div key={number} className="disc__face">
        <div className="disc__turn">
          {picture ? <img className="disc__art" src={picture} alt="" /> : <Scene number={number} />}
        </div>
      </div>
      <span className="disc__shine" />
      <span className="disc__hub" />
    </div>
  )
}
