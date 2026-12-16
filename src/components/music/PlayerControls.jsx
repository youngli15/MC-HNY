import { PauseIcon, PlayIcon, SkipIcon } from '../ui/icons.jsx'
import { content } from '../../content/siteContent.js'
import { fill } from '../../utils.js'
import './PlayerControls.css'

// 75 seconds becomes "1:15"
function clock(seconds) {
  const whole = Math.floor(seconds)
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

/** Current song, progress bar and the three buttons. `player` comes from usePlayer. */
export default function PlayerControls({ player }) {
  const { track, playing, time, duration, failed } = player
  const text = content.music

  return (
    <section className="player" aria-label={text.playerLabel}>
      <div className="player__now" aria-live="polite">
        <h2 className="player__song">{track.title}</h2>
        {failed ? (
          <p className="player__problem">{fill(text.missing, { file: track.file })}</p>
        ) : (
          track.artist && <p className="player__artist">{track.artist}</p>
        )}
      </div>

      <div className="player__progress">
        <span aria-hidden="true">{clock(time)}</span>
        <input
          type="range"
          className="player__seek"
          style={{ '--progress': `${duration ? (time / duration) * 100 : 0}%` }}
          min="0"
          max={duration || 1}
          step="any"
          value={Math.min(time, duration || 1)}
          disabled={!duration}
          aria-label={text.progressLabel}
          aria-valuetext={`${clock(time)} / ${clock(duration)}`}
          onChange={(event) => player.seek(Number(event.target.value))}
        />
        <span aria-hidden="true">{duration ? clock(duration) : '–:––'}</span>
      </div>

      <div className="player__buttons">
        <button type="button" className="player__skip" aria-label={text.previous} onClick={player.previous}>
          <SkipIcon back />
        </button>
        <button
          type="button"
          className="player__play"
          aria-label={playing ? text.pause : text.play}
          onClick={player.toggle}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button type="button" className="player__skip" aria-label={text.next} onClick={player.next}>
          <SkipIcon />
        </button>
      </div>
    </section>
  )
}
