import { useEffect, useRef, useState } from 'react'
import GiftBox from '../present/GiftBox.jsx'
import GiftEmblem from './GiftEmblem.jsx'
import { content } from '../../content/siteContent.js'
import { prefersLessMotion } from '../../utils.js'
import './MysteryGift.css'

// Timings in milliseconds. They match the animations in MysteryGift.css.
const UNWRAP_MS = 1000 // shake, bow tugs loose, lid pops
const LID_POP_MS = 600 // moment the paper bits fly
const REVEAL_MS = 1250 // prize rises, then the tag is scratched
const SETTLE_MS = 500 // extra taps right after the reveal are ignored

/**
 * One wrapped gift. The first tap unwraps it and reveals its name,
 * a later tap goes inside.
 *
 *   waiting   true while another gift is being opened
 *   onSparkle (x, y, big) throws paper bits at that spot on screen
 */
export default function MysteryGift({
  id,
  color,
  number,
  unlocked,
  waiting,
  onStart,
  onRevealed,
  onEnter,
  onSparkle,
}) {
  // 'unwrapping' | 'revealing' while the animation plays
  const [step, setStep] = useState(null)
  const timers = useRef([])
  const busy = useRef(false)
  const revealedAt = useRef(0)
  const boxRef = useRef(null)
  const tagRef = useRef(null)
  const text = content.gifts
  const name = content[id].title

  const phase = unlocked ? 'open' : (step ?? 'wrapped')
  // The name and the prize do not exist on the page until the box is open.
  const showPrize = phase === 'revealing' || phase === 'open'

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  function later(ms, action) {
    timers.current.push(setTimeout(action, ms))
  }

  // Throws paper bits from a point inside an element (0.5 = its middle).
  function sparkle(element, heightShare, big) {
    if (prefersLessMotion()) return
    const box = element.getBoundingClientRect()
    onSparkle(box.left + box.width / 2, box.top + box.height * heightShare, big)
  }

  function press() {
    if (unlocked) {
      if (performance.now() - revealedAt.current > SETTLE_MS) onEnter(id)
      return
    }
    if (busy.current || waiting) return
    busy.current = true
    onStart(id)
    setStep('unwrapping')

    const calm = prefersLessMotion()
    const unwrap = calm ? 200 : UNWRAP_MS
    const reveal = calm ? 300 : REVEAL_MS
    if (!calm) later(LID_POP_MS, () => sparkle(boxRef.current, 0.4, true))
    later(unwrap, () => setStep('revealing'))
    later(unwrap + reveal, () => {
      revealedAt.current = performance.now()
      sparkle(tagRef.current, 0.5, false)
      onRevealed(id)
    })
  }

  return (
    <button
      type="button"
      className={`mystery mystery--${phase}`}
      aria-label={unlocked ? `${name}. ${text.enterLabel}` : `${text.itemName} ${number}`}
      aria-disabled={waiting || undefined}
      onClick={press}
    >
      <span ref={boxRef} className="mystery__box">
        <GiftBox color={color}>
          {showPrize && (
            <g className="mystery__prize">
              <GiftEmblem id={id} x="48" y="2" width="104" height="104" />
            </g>
          )}
        </GiftBox>
      </span>

      <span ref={tagRef} className="mystery__tag">
        <span className="mystery__name">{showPrize ? name : ''}</span>
        {phase !== 'open' && <span className="mystery__foil">{text.mystery}</span>}
        {phase === 'revealing' && <span className="mystery__coin" />}
      </span>
    </button>
  )
}
