import { useEffect, useState } from 'react'
import ScreenLayout from '../components/layout/ScreenLayout.jsx'
import GiftDock from '../components/gifts/GiftDock.jsx'
import Button from '../components/ui/Button.jsx'
import { ChevronLeft, ChevronRight } from '../components/ui/icons.jsx'
import PhotoFeed from '../components/pictures/PhotoFeed.jsx'
import PhotoGrid from '../components/pictures/PhotoGrid.jsx'
import ViewSwitch from '../components/pictures/ViewSwitch.jsx'
import { content } from '../content/siteContent.js'
import { useVault } from '../vault/VaultContext.js'
import './PicturesScreen.css'

const text = content.pictures

export default function PicturesScreen() {
  const { photos, ending } = useVault().data.pictures
  const last = photos.length // the closing note comes after the last photo
  // The chosen photo lives here, so it survives switching between feed and grid
  const [index, setIndex] = useState(0)
  const [view, setView] = useState('feed')
  const feed = view === 'feed'

  const open = (i) => { setIndex(i); setView('feed') }

  useEffect(() => {
    if (!feed) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(last, i + 1))
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [feed, last])

  return (
    <ScreenLayout title={text.title} hideTitle className="pics" footer={<GiftDock />}>
      {photos.length === 0 ? (
        <p className="pics__empty">{text.empty}</p>
      ) : feed ? (
        <PhotoFeed photos={photos} ending={ending} index={index} onIndex={setIndex} />
      ) : (
        <PhotoGrid photos={photos} ending={ending} index={index} onOpen={open} />
      )}

      <nav className="pics__bar">
        <Button variant="secondary" className="pics__step" aria-label={text.previousLabel} disabled={index === 0} hidden={!feed} onClick={() => setIndex(index - 1)}>
          <ChevronLeft />
        </Button>
        <ViewSwitch view={view} onChange={setView} />
        <Button variant="secondary" className="pics__step" aria-label={text.nextLabel} disabled={index === last} hidden={!feed} onClick={() => setIndex(index + 1)}>
          <ChevronRight />
        </Button>
      </nav>
    </ScreenLayout>
  )
}
