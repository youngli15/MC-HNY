import { FeedIcon, GridIcon } from '../ui/icons.jsx'
import { content } from '../../content/siteContent.js'
import './ViewSwitch.css'

const text = content.pictures

/** Two-part switch between the feed and the grid. */
export default function ViewSwitch({ view, onChange }) {
  return (
    <div className="switch" role="group" aria-label={text.switchLabel} data-view={view}>
      <span className="switch__thumb" aria-hidden="true" />
      <button type="button" aria-label={text.feedLabel} aria-pressed={view === 'feed'} onClick={() => onChange('feed')}>
        <FeedIcon />
      </button>
      <button type="button" aria-label={text.gridLabel} aria-pressed={view === 'grid'} onClick={() => onChange('grid')}>
        <GridIcon />
      </button>
    </div>
  )
}
