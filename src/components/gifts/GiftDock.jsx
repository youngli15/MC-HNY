import GiftEmblem from './GiftEmblem.jsx'
import { useGifts } from '../../gifts/GiftsContext.js'
import { GIFTS } from '../../gifts/gifts.js'
import { useNavigation } from '../../navigation/NavigationContext.js'
import { content } from '../../content/siteContent.js'
import './GiftDock.css'

/**
 * Shortcuts between opened gifts, for the bottom of a gift page:
 *   <ScreenLayout footer={<GiftDock />}>
 * Wrapped gifts are never listed. It appears once two gifts are open.
 */
export default function GiftDock() {
  const { unlocked } = useGifts()
  const { screenId, goTo } = useNavigation()
  if (unlocked.length < 2) return null

  return (
    <nav className="dock" aria-label={content.gifts.dockLabel}>
      {GIFTS.filter(({ id }) => unlocked.includes(id)).map(({ id }) => (
        <button
          key={id}
          type="button"
          className="dock__item"
          aria-current={id === screenId ? 'page' : undefined}
          onClick={() => goTo(id)}
        >
          <GiftEmblem id={id} className="dock__icon" />
          {content[id].title}
        </button>
      ))}
    </nav>
  )
}
