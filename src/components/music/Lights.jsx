import './Lights.css'

const BULBS = 11

/** A string of Christmas lights that twinkles along with the music. */
export default function Lights({ on }) {
  return (
    <div className={on ? 'lights lights--on' : 'lights'} aria-hidden="true">
      {Array.from({ length: BULBS }, (_, index) => {
        // hangs lowest in the middle
        const sag = Math.sin((Math.PI * (index + 0.5)) / BULBS)
        return <span key={index} className="lights__bulb" style={{ '--sag': sag.toFixed(3) }} />
      })}
    </div>
  )
}
