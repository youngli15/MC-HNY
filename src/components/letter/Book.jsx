import { useEffect, useRef, useState } from 'react'
import Button from '../ui/Button.jsx'
import { ChevronLeft, ChevronRight } from '../ui/icons.jsx'
import BookCover from './BookCover.jsx'
import LetterPage from './LetterPage.jsx'
import { content } from '../../content/siteContent.js'
import { fill } from '../../utils.js'
import { useSwipe } from '../../useSwipe.js'
import './Book.css'

/**
 * The book. Leaf 0 is the cover, leaves 1..N are the pages of the letter.
 * A leaf is "turned" once the reader has gone past it.
 */
export default function Book({ cover, pages }) {
  const [current, setCurrent] = useState(0) // the leaf you are looking at
  const [turning, setTurning] = useState(null) // { leaf, step } while a page is moving
  const busy = useRef(false)
  const timer = useRef(null)
  const bookRef = useRef(null)
  const text = content.letter
  const total = pages.length

  useEffect(() => () => clearTimeout(timer.current), [])
  const swipeProps = useSwipe((step) => go(step))

  function go(step) {
    const next = current + step
    if (busy.current || next < 0 || next > total) return
    busy.current = true
    setTurning({ leaf: step > 0 ? current : next, step })
    setCurrent(next)
    // How long a turn lasts is set once, as --turn in Book.css
    const turnMs = parseFloat(getComputedStyle(bookRef.current).getPropertyValue('--turn'))
    timer.current = setTimeout(() => {
      busy.current = false
      setTurning(null)
    }, turnMs + 30)
  }

  // Left and right arrow keys turn the pages
  useEffect(() => {
    function onKey(event) {
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  if (total === 0) return <p className="reader__empty">{text.empty}</p>

  const onCover = current === 0
  const onLast = current === total

  // Only the leaves near the reader are drawn, to keep phones fast.
  const leaves = []
  for (let index = Math.max(0, current - 2); index <= Math.min(total, current + 2); index++) {
    const classes = ['leaf', index === 0 ? 'leaf--cover' : 'leaf--page']
    classes.push(index < current ? 'leaf--turned' : 'leaf--flat')
    if (turning?.leaf === index) classes.push('leaf--turning')
    // The page underneath gets a shadow from the page that is moving over it
    if (turning && index === turning.leaf + 1) classes.push(turning.step > 0 ? 'leaf--cast-out' : 'leaf--cast-in')

    leaves.push(
      <div
        key={index}
        className={classes.join(' ')}
        style={{ zIndex: turning?.leaf === index ? 100 : index < current ? index : 60 - index }}
        inert={index !== current}
        onClick={index === 0 && onCover ? () => go(1) : undefined}
      >
        {index === 0 ? <BookCover {...cover} /> : <LetterPage page={pages[index - 1]} number={index} />}
        <span className="leaf__shade" />
        <span className="leaf__cast" />
      </div>,
    )
  }

  const counter = onCover
    ? fill(text.coverCount, { total })
    : fill(text.pageOf, { page: current, total })

  return (
    <div className="reader">
      <div className="reader__stage">
        <div
          ref={bookRef}
          className={onCover ? 'book book--closed' : 'book'}
          role="group"
          aria-label={text.bookLabel}
          {...swipeProps}
        >
          <span className="book__spine" />
          <span className="book__block" />
          <span className="book__ribbon" />
          {leaves}
        </div>
      </div>

      <nav className="reader__nav">
        <Button
          variant="secondary"
          className="reader__prev"
          aria-label={text.previousLabel}
          disabled={onCover}
          onClick={() => go(-1)}
        >
          <ChevronLeft />
          <span className="reader__label">{text.previous}</span>
        </Button>

        <p className="reader__count" role="status">
          {counter}
        </p>

        <Button
          className="reader__next"
          aria-label={onCover ? text.openLabel : text.nextLabel}
          disabled={onLast}
          onClick={() => go(1)}
        >
          <span className="reader__label">{onCover ? text.open : text.next}</span>
          <ChevronRight />
        </Button>
      </nav>
    </div>
  )
}
