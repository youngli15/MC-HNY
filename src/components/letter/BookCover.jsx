import { useVault } from '../../vault/VaultContext.js'

// Your own logo: put a file named book-logo.svg (or .png / .webp) in src/assets/images/ and it replaces the wreath.

// Twelve gold holly leaves round a wreath; the berries sit between them.
const LEAVES = Array.from({ length: 12 }, (_, index) => index * 30)
const LEAF = 'M0 0C7-9 7-24 0-35C-7-24-7-9 0 0Z'

/** The front of the book: red cloth with gold foil. */
export default function BookCover({ title, subtitle }) {
  const { data, url } = useVault()
  const custom = data.bookLogo && url('images', data.bookLogo)
  return (
    <div className="cover">
      <span className="cover__frame" />
      {custom ? (
        <img className="cover__wreath cover__logo" src={custom} alt="" draggable="false" />
      ) : (
      <svg className="cover__wreath" viewBox="-100 -100 200 200" aria-hidden="true">
        <defs>
          <linearGradient id="cover-foil" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6e6b6" />
            <stop offset="0.5" stopColor="#c9a560" />
            <stop offset="1" stopColor="#e8cf8e" />
          </linearGradient>
        </defs>
        {LEAVES.map((angle) => (
          <g key={angle} transform={`rotate(${angle}) translate(0 -58)`}>
            <path d={LEAF} fill="url(#cover-foil)" />
            <path d="M0-3V-30" stroke="#7a1a28" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
          </g>
        ))}
        {LEAVES.map((angle) => (
          <g key={`b${angle}`} transform={`rotate(${angle + 15}) translate(0 -62)`} fill="#fbf3e2">
            <circle r="3.4" />
            <circle cx="5.5" cy="4" r="2.6" />
          </g>
        ))}
      </svg>
      )}
      <h2 className="cover__title">{title}</h2>
      <p className="cover__subtitle">{subtitle}</p>
    </div>
  )
}
