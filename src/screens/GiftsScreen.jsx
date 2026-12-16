import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import ScreenLayout from '../components/layout/ScreenLayout.jsx'
import MysteryGift from '../components/gifts/MysteryGift.jsx'
import { createCrumbs } from '../components/present/crumbs.js'
import { useNavigation } from '../navigation/NavigationContext.js'
import { useGifts } from '../gifts/GiftsContext.js'
import { GIFTS } from '../gifts/gifts.js'
import { content } from '../content/siteContent.js'
import { fill } from '../utils.js'
import './GiftsScreen.css'

export default function GiftsScreen() {
  const { transition, goTo } = useNavigation()
  const { unlocked, unlock } = useGifts()
  // Set only when arriving straight from the popped present.
  const [from] = useState(() => (transition?.name === 'unwrap' ? transition.origin : null))
  const [openingId, setOpeningId] = useState(null)
  const [newestId, setNewestId] = useState(null) // opened during this visit
  const listRef = useRef(null)
  const canvasRef = useRef(null)
  const crumbs = useRef(null)
  const text = content.gifts

  useEffect(() => {
    crumbs.current = createCrumbs(canvasRef.current)
    return () => crumbs.current.stop()
  }, [])

  // Each gift starts where the big present was, then flies to its own place.
  useLayoutEffect(() => {
    if (!from) return
    const flights = [...listRef.current.children].map((item, index) => {
      const box = item.getBoundingClientRect()
      const x = from.x - (box.left + box.width / 2)
      const y = from.y - (box.top + box.height / 2)
      return item.animate(
        [{ transform: `translate(${x}px, ${y}px) scale(${from.size / box.height})` }, { transform: 'none' }],
        {
          duration: 850,
          delay: 140 + index * 120,
          easing: 'cubic-bezier(0.34, 1.4, 0.5, 1)',
          fill: 'backwards',
        },
      )
    })
    return () => flights.forEach((flight) => flight.cancel())
  }, [from])

  let message = text.message
  if (openingId) message = text.opening
  else if (unlocked.length === GIFTS.length) message = text.allOpen
  else if (newestId) message = fill(text.found, { name: content[newestId].title })
  else if (unlocked.length) message = text.someOpen

  function revealed(id) {
    unlock(id)
    setNewestId(id)
    setOpeningId(null)
  }

  return (
    <ScreenLayout title={text.title} intro={<span role="status">{message}</span>} className="gifts">
      <ul ref={listRef} className={from ? 'trio trio--arriving' : 'trio'}>
        {GIFTS.map(({ id, color }, index) => (
          <li key={id} className="trio__item" style={{ zIndex: GIFTS.length - index }}>
            <MysteryGift
              id={id}
              color={color}
              number={index + 1}
              unlocked={unlocked.includes(id)}
              waiting={openingId !== null && openingId !== id}
              onStart={setOpeningId}
              onRevealed={revealed}
              onEnter={goTo}
              onSparkle={(x, y, big) => crumbs.current.burst(x, y, big)}
            />
          </li>
        ))}
      </ul>

      <canvas ref={canvasRef} className="gifts__crumbs" aria-hidden="true" />
    </ScreenLayout>
  )
}
