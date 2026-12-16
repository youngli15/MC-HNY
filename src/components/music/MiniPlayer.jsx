import { useMusic } from './MusicContext.js'
import { useNavigation } from '../../navigation/NavigationContext.js'
import { SCREENS } from '../../navigation/screens.js'
import { PauseIcon, PlayIcon, SkipIcon } from '../ui/icons.jsx'
import { content } from '../../content/siteContent.js'
import './MiniPlayer.css'

/**
 * A small music controller in the top right corner, so the visitor can
 * pause or skip while reading the letter or looking at photos.
 * Which pages show it is set by `miniPlayer` in navigation/screens.js.
 */
export default function MiniPlayer() {
  const { screenId } = useNavigation()
  const { track, playing, started, toggle, next } = useMusic()
  const text = content.music
  const show = SCREENS[screenId].miniPlayer
  if (!track || !(show === true || (show === 'started' && started))) return null

  return (
    <div className="mini" role="group" aria-label={text.miniLabel}>
      <span className={playing ? 'mini__bars mini__bars--on' : 'mini__bars'} aria-hidden="true">
        <i /><i /><i />
      </span>
      <button type="button" aria-label={playing ? text.pause : text.play} onClick={toggle}>
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
      <button type="button" aria-label={text.next} onClick={next}>
        <SkipIcon />
      </button>
    </div>
  )
}
