import './Backdrop.css'

// [horizontal position (%), height (px)]
const BACK_TREES = [
  [2, 96], [9, 68], [15, 120], [27, 58], [71, 62], [80, 112], [88, 78], [96, 132],
]
const FRONT_TREES = [
  [-1, 150], [6, 98], [92, 108], [101, 164],
]

function Tree({ left, height, variant }) {
  return (
    <svg
      className={`backdrop__tree backdrop__tree--${variant}`}
      style={{ left: `${left}%`, '--tree-height': `${height}px` }}
      viewBox="0 0 60 100"
    >
      <path d="M30 0 45 28H38L52 54H43L60 84H34V100H26V84H0L17 54H8L22 28H15Z" />
    </svg>
  )
}

/** The night sky, pine trees and snowy ground behind every page. */
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      {BACK_TREES.map(([left, height]) => (
        <Tree key={left} left={left} height={height} variant="far" />
      ))}
      <svg className="backdrop__ground backdrop__ground--far" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0 62C190 8 330 40 500 62S830 96 990 48C1080 22 1150 28 1200 40V120H0Z" />
      </svg>
      {FRONT_TREES.map(([left, height]) => (
        <Tree key={left} left={left} height={height} variant="near" />
      ))}
      <svg className="backdrop__ground backdrop__ground--near" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0 76C130 48 260 34 420 34S760 40 940 56S1100 64 1200 46V120H0Z" />
      </svg>
    </div>
  )
}
