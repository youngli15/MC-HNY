import './Card.css'

/** A cream gift tag with a gold string. */
export default function Card({ children }) {
  return (
    <div className="card">
      <svg className="card__string" viewBox="0 0 80 52" aria-hidden="true">
        <path d="M40 46C22 36 12 14 24 6s22 10 16 40C36 18 50 0 62 8s0 28-22 38" />
      </svg>
      <div className="card__body">{children}</div>
    </div>
  )
}
