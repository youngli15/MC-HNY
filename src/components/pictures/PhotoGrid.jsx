import { useEffect, useRef } from 'react'
import { useVault } from '../../vault/VaultContext.js'
import { HeartIcon } from '../ui/icons.jsx'
import { fill } from '../../utils.js'
import { content } from '../../content/siteContent.js'
import './PhotoGrid.css'

const text = content.pictures

// Photos next to each other with the same month share one heading
function groupByMonth(photos) {
  const groups = []
  photos.forEach((photo, i) => {
    const last = groups[groups.length - 1]
    if (last && last.month === photo.month) last.items.push({ photo, i })
    else groups.push({ month: photo.month, items: [{ photo, i }] })
  })
  return groups
}

/** Three columns of small photos, no notes. Tap one to open it in the feed. */
export default function PhotoGrid({ photos, ending, index, onOpen }) {
  const { url } = useVault()
  const scroller = useRef(null)

  // Show the photo you were just looking at
  useEffect(() => {
    const el = scroller.current?.querySelector('[aria-current="true"]') ?? scroller.current?.querySelector('.grid__end')
    el?.scrollIntoView({ block: 'nearest' })
  }, [])

  return (
    <div className="grid" ref={scroller}>
      {groupByMonth(photos).map((group, g) => (
        <section key={g} className="grid__group">
          {group.month && <h2 className="grid__month">{group.month}</h2>}
          <div className="grid__tiles">
            {group.items.map(({ photo, i }) => (
              <button
                key={photo.file + i}
                type="button"
                className="grid__tile"
                aria-label={fill(text.openLabel, { n: i + 1 })}
                aria-current={i === index}
                onClick={() => onOpen(i)}
              >
                {url('pictures', photo.file) ? (
                  <img src={url('pictures', photo.file)} alt="" loading="lazy" draggable="false" />
                ) : (
                  <span className="grid__missing">{photo.file}</span>
                )}
              </button>
            ))}
          </div>
        </section>
      ))}
      <button type="button" className="grid__end" aria-current={index === photos.length} onClick={() => onOpen(photos.length)}>
        <HeartIcon />
        <strong>{ending.title}</strong>
      </button>
    </div>
  )
}
