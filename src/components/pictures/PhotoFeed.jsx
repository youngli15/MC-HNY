import { useVault } from '../../vault/VaultContext.js'
import { HeartIcon } from '../ui/icons.jsx'
import { content } from '../../content/siteContent.js'
import { fill } from '../../utils.js'
import { useSwipe } from '../../useSwipe.js'
import './PhotoFeed.css'

const text = content.pictures

/**
 * One big photo at a time, with its note underneath.
 * The closing note is the last slide, right after the final photo.
 */
export default function PhotoFeed({ photos, ending, index, onIndex }) {
  const { url: fileUrl } = useVault()
  const total = photos.length

  const go = (to) => onIndex(Math.max(0, Math.min(total, to)))
  const swipeProps = useSwipe((step) => go(index + step))

  const label = index < total ? fill(text.photoLabel, { n: index + 1, total }) : text.endLabel

  return (
    <div className="feed">
      <p className="feed__count" role="status">{label}</p>
      <div className="feed__stage" {...swipeProps}>
        <div className="feed__track" style={{ transform: `translateX(${-index * 100}%)` }}>
          {photos.map((photo, i) => {
            const url = fileUrl('pictures', photo.file)
            const near = Math.abs(i - index) <= 1
            return (
              <article key={photo.file + i} className="feed__slide" inert={i !== index} aria-label={label}>
                <div className="feed__card">
                  <div className="feed__photo">
                    {url ? near && (
                      <>
                        <img className="feed__backdrop" src={url} alt="" aria-hidden="true" draggable="false" />
                        <img className="feed__image" src={url} alt={photo.alt || `Photo ${i + 1}`} draggable="false" decoding="async" />
                      </>
                    ) : (
                      <p className="feed__missing">{fill(text.missing, { file: photo.file })}</p>
                    )}
                  </div>
                  <p className="feed__note">{photo.note}</p>
                </div>
              </article>
            )
          })}
          <article className="feed__slide" inert={index !== total}>
            <div className="feed__card feed__card--end">
              <div className="feed__ending">
                <HeartIcon />
                <h2>{ending.title}</h2>
                <p>{ending.text}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  )
}
