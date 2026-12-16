import { useEffect, useRef, useState } from 'react'
import ScreenLayout from '../components/layout/ScreenLayout.jsx'
import GiftBox from '../components/present/GiftBox.jsx'
import RibbonProgress from '../components/present/RibbonProgress.jsx'
import { createCrumbs } from '../components/present/crumbs.js'
import { useNavigation } from '../navigation/NavigationContext.js'
import { content, settings } from '../content/siteContent.js'
import { prefersLessMotion } from '../utils.js'
import './PresentScreen.css'

// How long the full present trembles before it pops. Matches present-open in CSS.
const OPEN_MS = 900

// A quick squash and wobble, alternating sides
function bounce(element, count) {
  const side = count % 2 ? 1 : -1
  element.animate(
    [
      { transform: 'none' },
      { transform: `scale(1.09, 0.9) rotate(${side * 3}deg)`, offset: 0.3 },
      { transform: `translateY(-3%) scale(0.96, 1.05) rotate(${side * -2}deg)`, offset: 0.65 },
      { transform: 'none' },
    ],
    { duration: 220, easing: 'ease-out' },
  )
}

export default function PresentScreen() {
  const { goTo } = useNavigation()
  const text = content.present
  const total = settings.tapsToUnlock

  // Kept only in memory, so refreshing the page starts again from zero.
  const [taps, setTaps] = useState(0)
  const countRef = useRef(0) // up to date even when taps arrive faster than the screen redraws

  const buttonRef = useRef(null)
  const boxRef = useRef(null)
  const canvasRef = useRef(null)
  const crumbs = useRef(null)
  const timer = useRef(null)

  useEffect(() => {
    crumbs.current = createCrumbs(canvasRef.current)
    return () => {
      crumbs.current.stop()
      clearTimeout(timer.current)
    }
  }, [])

  const opening = taps >= total
  const cheer = text.cheers.findLast(({ at }) => taps >= Math.ceil(at * total))
  const message = opening ? text.done : (cheer?.text ?? text.message)

  function tap(x, y) {
    if (countRef.current >= total) return // finished: extra taps do nothing
    const before = countRef.current
    const count = (countRef.current = Math.min(total, before + settings.countPerTap))
    setTaps(count)

    const calm = prefersLessMotion()
    if (!calm) {
      const milestone = text.cheers.some(({ at }) => before < Math.ceil(at * total) && Math.ceil(at * total) <= count)
      bounce(boxRef.current, count)
      crumbs.current.burst(x, y, milestone || count === total)
    }

    if (count === total) {
      timer.current = setTimeout(
        () => {
          const box = buttonRef.current.getBoundingClientRect()
          goTo('gifts', {
            transition: 'unwrap',
            origin: { x: box.left + box.width / 2, y: box.top + box.height / 2, size: box.width },
          })
        },
        calm ? 400 : OPEN_MS,
      )
    }
  }

  return (
    <ScreenLayout
      title={text.title}
      intro={<span role="status">{message}</span>}
      className="present"
      footer={<RibbonProgress value={taps} max={total} label={text.progressLabel} />}
    >
      <button
        ref={buttonRef}
        type="button"
        className={`present__button${taps === 0 ? ' present__button--waiting' : ''}${opening ? ' present__button--opening' : ''}`}
        style={{ '--progress': taps / total }}
        aria-label={text.button}
        // Counts the moment the finger touches, so it feels instant.
        onPointerDown={(event) => {
          if (event.button === 0) tap(event.clientX, event.clientY)
        }}
        // Keyboard and screen readers: a "click" with no pointer behind it.
        onClick={(event) => {
          if (event.detail !== 0) return
          const box = event.currentTarget.getBoundingClientRect()
          tap(box.left + box.width / 2, box.top + box.height / 2)
        }}
        // Holding a key down must not count as many taps.
        onKeyDown={(event) => {
          if (event.repeat) event.preventDefault()
        }}
        onContextMenu={(event) => event.preventDefault()}
      >
        <span className="present__mood">
          <span ref={boxRef} className="present__box">
            <GiftBox color="red" />
          </span>
        </span>
      </button>

      <canvas ref={canvasRef} className="present__crumbs" aria-hidden="true" />
    </ScreenLayout>
  )
}
