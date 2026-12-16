import { useNavigation } from '../../navigation/NavigationContext.js'
import { SCREENS } from '../../navigation/screens.js'
import { settings } from '../../content/siteContent.js'
import Backdrop from './Backdrop.jsx'
import Snowfall from '../effects/Snowfall.jsx'
import TransitionOverlay from '../transitions/TransitionOverlay.jsx'
import { useVault } from '../../vault/VaultContext.js'
import MiniPlayer from '../music/MiniPlayer.jsx'
import DevNav from '../dev/DevNav.jsx'
import './AppLayout.css'

/** The frame around every page: scenery, snow, current page and transitions. */
export default function AppLayout() {
  const { screenId, isTransitioning } = useNavigation()
  const { data } = useVault()
  const { component: Screen, private: needsVault } = SCREENS[screenId]

  return (
    <div className="app">
      <Backdrop />
      <Snowfall density={settings.snow.density} />

      {/* key: each page starts fresh, scrolled to the top */}
      <main key={screenId} className="app__stage" inert={isTransitioning}>
        {(!needsVault || data) && <Screen />}
      </main>

      <MiniPlayer />
      <TransitionOverlay />
      {settings.showDevTools && import.meta.env.DEV && <DevNav />}
    </div>
  )
}
