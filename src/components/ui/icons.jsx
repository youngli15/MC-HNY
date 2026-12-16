/** Small hand-made icons. Add new ones here. */

export function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 4 7 12l8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Eye({ crossed = false }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 12C5 7.5 8.3 5.5 12 5.5s7 2 9.5 6.5c-2.5 4.5-5.8 6.5-9.5 6.5S5 16.5 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
      {crossed && <path d="M4 4l16 16" />}
    </svg>
  )
}

export function PlayIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.5 5.2c0-1.2 1.3-1.9 2.3-1.3l10 6.8c.9.6.9 2 0 2.6l-10 6.8c-1 .6-2.3-.1-2.3-1.3z" />
    </svg>
  )
}

export function PauseIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="5.5" y="4" width="4.6" height="16" rx="2.3" />
      <rect x="13.9" y="4" width="4.6" height="16" rx="2.3" />
    </svg>
  )
}

/** Next song, or previous song with `back`. */
export function SkipIcon({ back = false }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <g transform={back ? 'matrix(-1 0 0 1 24 0)' : undefined}>
        <path d="M4 6.2c0-1 1.1-1.6 2-1.1l8.4 5.7c.8.5.8 1.9 0 2.4L6 18.9c-.9.5-2-.1-2-1.1z" />
        <rect x="16.4" y="5" width="3.8" height="14" rx="1.9" />
      </g>
    </svg>
  )
}

export function ChevronRight() {
  return (
    <span style={{ display: 'inline-flex', transform: 'scaleX(-1)' }}>
      <ChevronLeft />
    </span>
  )
}

/** One big photo with its note underneath: the feed view. */
export function FeedIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="2.5" width="14" height="13" rx="3.5" />
      <path d="m5.5 12 4-3.5 3 2.5 2-1.5 3.5 2.5" />
      <path d="M7 19.5h10M9.5 22h5" />
    </svg>
  )
}

/** Little tiles in rows: the grid view. */
export function GridIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="3" y="3" width="5.4" height="8" rx="1.6" />
      <rect x="9.3" y="3" width="5.4" height="8" rx="1.6" />
      <rect x="15.6" y="3" width="5.4" height="8" rx="1.6" />
      <rect x="3" y="13" width="5.4" height="8" rx="1.6" />
      <rect x="9.3" y="13" width="5.4" height="8" rx="1.6" />
      <rect x="15.6" y="13" width="5.4" height="8" rx="1.6" />
    </svg>
  )
}

/** A small heart for the closing note. */
export function HeartIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.8-8 11-8 11Z" />
    </svg>
  )
}
