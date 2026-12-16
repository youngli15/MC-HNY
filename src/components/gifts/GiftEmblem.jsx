/** The little picture for each gift: found inside its box and on its shortcut. */

const ART = {
  // a record with two notes
  music: (
    <>
      <circle cx="46" cy="52" r="36" fill="#10201a" stroke="#f5e9d3" strokeWidth="2.5" />
      <g fill="none" stroke="#f5e9d3" strokeOpacity="0.28" strokeWidth="1.5">
        <circle cx="46" cy="52" r="29" />
        <circle cx="46" cy="52" r="22" />
      </g>
      <circle cx="46" cy="52" r="14" fill="#c4333f" />
      <circle cx="46" cy="52" r="3.5" fill="#f5e9d3" />
      <g fill="#e4c98c" stroke="#6f5424" strokeWidth="2" strokeLinejoin="round">
        <path d="M63 42V13l30-8v29h-6V17l-18 5v20z" />
        <ellipse cx="62" cy="43" rx="8" ry="6.5" />
        <ellipse cx="86" cy="35" rx="8" ry="6.5" />
      </g>
    </>
  ),
  // an envelope closed with a wax seal
  letter: (
    <g strokeLinejoin="round">
      <rect x="9" y="19" width="82" height="58" rx="6" fill="#f7ead0" stroke="#a98540" strokeWidth="2.5" />
      <path d="M12 74 40 48M88 74 60 48" fill="none" stroke="#c9a560" strokeWidth="2" />
      <path d="M11 22 50 55l39-33" fill="#ead7b2" stroke="#a98540" strokeWidth="2.5" />
      <circle cx="50" cy="53" r="12" fill="#a9222f" stroke="#6f1520" strokeWidth="2" />
      <path d="m50 45.5 2.2 4.8 5.2.6-3.9 3.6 1.1 5.2-4.6-2.7-4.6 2.7 1.1-5.2-3.9-3.6 5.2-.6z" fill="#f1dca6" />
    </g>
  ),
  // two instant photos of a snowy night
  pictures: (
    <>
      {['rotate(-14 38 50)', 'translate(14 4) rotate(9 48 46)'].map((place) => (
        <g key={place} transform={place}>
          <rect x="18" y="14" width="56" height="66" rx="4" fill="#fbfdff" stroke="#a98540" strokeWidth="2" />
          <rect x="23" y="19" width="46" height="46" fill="#1f5a43" />
          <path d="M23 55q13-15 25-4t21-6v20H23z" fill="#dbe8e8" />
          <circle cx="57" cy="31" r="5" fill="#f1dca6" />
          <path d="m35 31 8 14H27z" fill="#0f3326" />
        </g>
      ))}
    </>
  ),
}

/** id: 'music' | 'letter' | 'pictures' */
export default function GiftEmblem({ id, ...props }) {
  return (
    <svg viewBox="0 0 100 100" overflow="visible" aria-hidden="true" {...props}>
      {ART[id]}
    </svg>
  )
}
