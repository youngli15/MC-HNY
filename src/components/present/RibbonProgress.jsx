import { useEffect, useRef } from 'react'
import './RibbonProgress.css'

/**
 * A ribbon that unrolls from a spool toward a bow.
 * The bow lights up when the ribbon reaches it.
 */
export default function RibbonProgress({ value, max, label }) {
  const numberRef = useRef(null)

  // A tiny bump on the number each time it changes
  useEffect(() => {
    if (value) {
      numberRef.current.animate([{ transform: 'scale(1.2)' }, { transform: 'none' }], 160)
    }
  }, [value])

  return (
    <div
      className={value >= max ? 'ribbon ribbon--done' : 'ribbon'}
      style={{ '--progress': value / max, '--turn': `${value * 24}deg` }}
    >
      <p className="ribbon__count" aria-hidden="true">
        <span ref={numberRef} className="ribbon__value">
          {value}
        </span>
        {` / ${max}`}
      </p>

      <div
        className="ribbon__row"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={`${value} of ${max}`}
      >
        <svg className="ribbon__spool" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#a9222f" stroke="#e4c98c" strokeWidth="3" />
          <path d="M20 5v30M5 20h30M9 9l22 22M31 9 9 31" stroke="#e4c98c" strokeWidth="1.5" opacity="0.7" />
          <circle cx="20" cy="20" r="5" fill="#f5e9d3" />
        </svg>

        <div className="ribbon__track">
          <div className="ribbon__fill" />
          <div className="ribbon__tip" />
        </div>

        <svg className="ribbon__bow" viewBox="0 0 48 40" aria-hidden="true">
          <path d="M24 18C14 0 0 5 3 15s14 8 21 3Zm0 0C34 0 48 5 45 15s-14 8-21 3Z" />
          <path d="m21 20-10 17 7-2 4 4 4-17Zm6 0 10 17-7-2-4 4-4-17Z" />
          <circle cx="24" cy="19" r="5.5" />
        </svg>
      </div>
    </div>
  )
}
