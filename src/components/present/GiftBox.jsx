import { memo } from 'react'
import './GiftBox.css'

// Dots on the wrapping paper: [x, y]
const DOTS = [
  [50, 108], [70, 132], [50, 156], [70, 178], [130, 108], [150, 132], [130, 156], [150, 178],
]

/**
 * A wrapped present. color: 'red' | 'green' | 'cream'
 * The CSS variable --progress (0 to 1) on any parent lifts the lid
 * and lets light out.
 * Anything passed as children sits inside the box and shows once the lid is off.
 */
function GiftBox({ color = 'red', children }) {
  return (
    <svg className={`gift gift--${color}`} viewBox="0 0 200 200" aria-hidden="true">
      <ellipse cx="100" cy="188" rx="82" ry="9" fill="#020c08" opacity="0.4" />

      {children && (
        <>
          {/* the open top, with whatever is inside */}
          <rect x="34" y="76" width="132" height="16" rx="5" fill="#2a0f12" />
          {children}
        </>
      )}

      {/* box */}
      <rect className="gift__box" x="34" y="86" width="132" height="102" rx="7" />
      {DOTS.map(([x, y]) => (
        <circle key={`${x}-${y}`} className="gift__dot" cx={x} cy={y} r="4" />
      ))}
      <rect className="gift__ribbon" x="87" y="86" width="26" height="102" />
      <path className="gift__shine" d="M92 90v94" />
      <path d="M136 86h23a7 7 0 0 1 7 7v88a7 7 0 0 1-7 7h-23z" fill="#000" opacity="0.14" />
      <rect x="34" y="86" width="132" height="11" fill="#000" opacity="0.24" />

      {/* light escaping from under the lid */}
      <rect className="gift__light" x="37" y="80" width="126" height="8" rx="4" />

      <g className="gift__lid">
        <rect className="gift__top" x="24" y="60" width="152" height="30" rx="7" />
        <path className="gift__shine" d="M32 66h50M118 66h50" />
        <rect className="gift__ribbon" x="87" y="60" width="26" height="30" />

        <g className="gift__bow">
          <path className="gift__ribbon" d="M94 62 68 90l14-2 5 10 15-34zM106 62l26 28-14-2-5 10-15-34z" />
          <path className="gift__ribbon gift__edge" d="M100 60C74 14 32 22 40 47c6 18 36 19 60 13z" />
          <path className="gift__ribbon gift__edge" d="M100 60c26-46 68-38 60-13-6 18-36 19-60 13z" />
          <path className="gift__fold" d="M90 54C70 32 51 33 53 44c3 10 20 13 37 10zM110 54c20-22 39-21 37-10-3 10-20 13-37 10z" />
          <rect className="gift__ribbon gift__edge" x="86" y="47" width="28" height="20" rx="8" />
        </g>
      </g>
    </svg>
  )
}

export default memo(GiftBox)
