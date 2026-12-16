import { content } from '../../content/siteContent.js'
import './Playlist.css'

/** The song sheet. The current song is highlighted and shows moving bars while it plays. */
export default function Playlist({ tracks, player }) {
  const text = content.music

  return (
    <section className="playlist">
      <h2 className="playlist__title">{text.playlistTitle}</h2>
      <ol className="playlist__list">
        {tracks.map((track, index) => {
          const current = index === player.index
          return (
            <li key={`${index}-${track.file}`}>
              <button
                type="button"
                className="playlist__song"
                aria-current={current ? 'true' : undefined}
                onClick={() => player.select(index)}
              >
                {/* number, or little sound bars on the current song */}
                <span className="playlist__mark" aria-hidden="true">
                  {current ? (
                    <span className={player.playing ? 'bars bars--moving' : 'bars'}>
                      <i />
                      <i />
                      <i />
                    </span>
                  ) : (
                    index + 1
                  )}
                </span>
                <span className="playlist__text">
                  <span className="playlist__name">{track.title}</span>
                  {track.artist && <span className="playlist__artist">{track.artist}</span>}
                </span>
                {current && (
                  <span className="visually-hidden">{player.playing ? text.nowPlaying : text.selected}</span>
                )}
              </button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
