import { useEffect, useRef, useState } from 'react'
import ScreenLayout from '../components/layout/ScreenLayout.jsx'
import BaubleButton from '../components/ui/BaubleButton.jsx'
import { useNavigation } from '../navigation/NavigationContext.js'
import { content } from '../content/siteContent.js'
import { prefersLessMotion } from '../utils.js'
import './IntroScreen.css'

// How long the ornament wiggles before it pops. Matches bauble-charge in CSS.
const CHARGE_MS = 460

export default function IntroScreen() {
  const { goTo, isTransitioning } = useNavigation()
  const [pressed, setPressed] = useState(false)
  const buttonRef = useRef(null)
  const timer = useRef(null)
  const { title, buttonLabel } = content.intro

  useEffect(() => () => clearTimeout(timer.current), [])

  function press() {
    if (timer.current) return // ignore extra taps
    setPressed(true)

    timer.current = setTimeout(
      () => {
        timer.current = null
        const box = buttonRef.current.getBoundingClientRect()
        goTo('password', {
          transition: 'burst',
          // the middle of the red ball, a little below the middle of the button
          origin: { x: box.left + box.width / 2, y: box.top + box.height * 0.57 },
        })
      },
      prefersLessMotion() ? 0 : CHARGE_MS,
    )
  }

  const state = pressed ? (isTransitioning ? 'popped' : 'charging') : 'idle'

  return (
    <ScreenLayout title={title} className="intro">
      <BaubleButton ref={buttonRef} state={state} aria-label={buttonLabel} onClick={press} />
    </ScreenLayout>
  )
}
