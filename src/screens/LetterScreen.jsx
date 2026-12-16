import ScreenLayout from '../components/layout/ScreenLayout.jsx'
import GiftDock from '../components/gifts/GiftDock.jsx'
import Book from '../components/letter/Book.jsx'
import { content } from '../content/siteContent.js'
import { useVault } from '../vault/VaultContext.js'
import './LetterScreen.css'

export default function LetterScreen() {
  const { letter } = useVault().data
  return (
    <ScreenLayout title={content.letter.title} hideTitle className="letter" footer={<GiftDock />}>
      <Book cover={letter.cover} pages={letter.pages} />
    </ScreenLayout>
  )
}
