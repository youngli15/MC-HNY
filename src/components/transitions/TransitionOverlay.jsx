import { useNavigation } from '../../navigation/NavigationContext.js'
import { TRANSITIONS } from './transitions.js'
import CanvasTransition from './CanvasTransition.jsx'
import './TransitionOverlay.css'

export default function TransitionOverlay() {
  const { transition } = useNavigation()
  if (!transition) return null

  const { name, phase, origin } = transition
  const { cover, reveal, scene } = TRANSITIONS[name]

  return (
    <div
      className={`transition transition--${name} transition--${phase}`}
      style={{ '--cover-ms': `${cover}ms`, '--reveal-ms': `${reveal}ms` }}
      aria-hidden="true"
    >
      {scene && <CanvasTransition createScene={scene} cover={cover} reveal={reveal} origin={origin} />}
    </div>
  )
}
