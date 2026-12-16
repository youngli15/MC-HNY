import './BaubleButton.css'

/**
 * A large Christmas ornament that works as a button.
 * state: 'idle' (waiting) | 'charging' (just pressed) | 'popped' (exploding)
 */
export default function BaubleButton({ ref, state = 'idle', ...props }) {
  return (
    <button ref={ref} type="button" className={`bauble bauble--${state}`} {...props}>
      <span className="bauble__body">
        <svg className="bauble__art" viewBox="0 0 200 232" aria-hidden="true">
          <defs>
            <radialGradient id="bauble-red" cx="36%" cy="32%" r="75%">
              <stop offset="0" stopColor="#e0505b" />
              <stop offset="0.45" stopColor="#b52533" />
              <stop offset="1" stopColor="#68121d" />
            </radialGradient>
            <linearGradient id="bauble-gold" x1="0" x2="1">
              <stop offset="0" stopColor="#8f7136" />
              <stop offset="0.35" stopColor="#f1dca6" />
              <stop offset="1" stopColor="#9c7c3c" />
            </linearGradient>
            <clipPath id="bauble-clip">
              <circle cx="100" cy="132" r="96" />
            </clipPath>
          </defs>

          {/* hanging loop and cap */}
          <circle cx="100" cy="15" r="11" fill="none" stroke="url(#bauble-gold)" strokeWidth="4" />
          <rect x="76" y="22" width="48" height="24" rx="5" fill="url(#bauble-gold)" />
          <path d="M86 24v20M100 24v20M114 24v20" stroke="#8f7136" strokeWidth="2" />

          <circle cx="100" cy="132" r="96" fill="url(#bauble-red)" />

          {/* painted bands */}
          <g clipPath="url(#bauble-clip)" fill="none" stroke="#e4c98c" strokeLinecap="round">
            <path d="M0 79q50 24 100 24t100-24" strokeWidth="2.5" />
            <path d="M0 70q50 24 100 24t100-24" strokeWidth="7" strokeDasharray="0.1 16" />
            <path d="M0 175q50 24 100 24t100-24" strokeWidth="2.5" />
            <path d="M0 184q50 24 100 24t100-24" strokeWidth="7" strokeDasharray="0.1 16" />
          </g>

          {/* shine */}
          <ellipse cx="62" cy="90" rx="27" ry="14" transform="rotate(-42 62 90)" fill="#fff" opacity="0.28" />
          <circle cx="48" cy="114" r="4.5" fill="#fff" opacity="0.4" />
        </svg>
      </span>
    </button>
  )
}
