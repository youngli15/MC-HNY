import { useEffect, useRef, useState } from 'react'

/**
 * One page of the letter.
 * `page` is a piece of text, or { title, text, align } (see content/letter.js).
 */
export default function LetterPage({ page, number }) {
  const { title, text, align } = typeof page === 'string' ? { text: page } : page
  // A blank line starts a new paragraph; single line breaks are kept by the CSS.
  const paragraphs = text.trim().split(/\n\s*\n/)
  const bodyRef = useRef(null)
  const [tooLong, setTooLong] = useState(false)

  // While you are writing (npm run dev only), warn when a page has more text than fits.
  useEffect(() => {
    if (!import.meta.env.DEV) return
    const body = bodyRef.current
    const check = () => setTooLong(body.scrollHeight > body.clientHeight + 1)
    check()
    document.fonts?.ready.then(check)
  }, [text, title])

  return (
    <div className="page">
      <div ref={bodyRef} className={align === 'center' ? 'page__body page__body--center' : 'page__body'}>
        {title && <h2 className="page__title">{title}</h2>}
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <span className="page__number">{number}</span>
      {tooLong && <span className="page__warning">Too much text for one page. Move some to a new page.</span>}
    </div>
  )
}
