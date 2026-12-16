import { useState } from 'react'
import { useNavigation } from '../../navigation/NavigationContext.js'
import { SCREENS } from '../../navigation/screens.js'
import './DevNav.css'

/** Building tool only. Turn off with showDevTools in siteContent.js. */
export default function DevNav() {
  const { screenId, goTo, isTransitioning } = useNavigation()
  const [open, setOpen] = useState(false)

  return (
    <nav className="devnav" aria-label="Pages (building tool)">
      <button
        type="button"
        className="devnav__toggle"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Pages'}
      </button>
      {open && (
        <ul className="devnav__list">
          {Object.entries(SCREENS).map(([id, screen]) => (
            <li key={id}>
              <button
                type="button"
                aria-current={id === screenId ? 'page' : undefined}
                disabled={isTransitioning}
                onClick={() => {
                  setOpen(false)
                  goTo(id)
                }}
              >
                {screen.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
