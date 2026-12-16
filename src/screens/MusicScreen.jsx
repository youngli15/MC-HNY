import ScreenLayout from '../components/layout/ScreenLayout.jsx'
import GiftDock from '../components/gifts/GiftDock.jsx'
import Disc from '../components/music/Disc.jsx'
import Lights from '../components/music/Lights.jsx'
import PlayerControls from '../components/music/PlayerControls.jsx'
import Playlist from '../components/music/Playlist.jsx'
import { useMusic } from '../components/music/MusicContext.js'
import { useVault } from '../vault/VaultContext.js'
import { content } from '../content/siteContent.js'
import './MusicScreen.css'

export default function MusicScreen() {
  const text = content.music
  const player = useMusic()
  const { music } = useVault().data

  return (
    <ScreenLayout title={text.title} hideTitle className="music" footer={<GiftDock />}>
      <div className="music__stage">
        <header className="music__note">
          <Lights on={player.playing} />
          <p>{music.note}</p>
        </header>

        {music.tracks.length > 0 ? (
          <>
            <div className="music__disc">
              <Disc cover={player.track.cover} number={player.index} spinning={player.playing} />
            </div>
            <div className="music__player">
              <PlayerControls player={player} />
            </div>
            <div className="music__list">
              <Playlist tracks={music.tracks} player={player} />
            </div>
          </>
        ) : (
          <p className="music__empty">{text.empty}</p>
        )}
      </div>
    </ScreenLayout>
  )
}
