import { NavigationProvider } from './navigation/NavigationProvider.jsx'
import AppLayout from './components/layout/AppLayout.jsx'
import { GiftsProvider } from './gifts/GiftsProvider.jsx'
import { VaultProvider } from './vault/VaultProvider.jsx'
import { MusicProvider } from './components/music/MusicProvider.jsx'

export default function App() {
  return (
    <NavigationProvider>
      <GiftsProvider>
        <VaultProvider>
          <MusicProvider>
            <AppLayout />
          </MusicProvider>
        </VaultProvider>
      </GiftsProvider>
    </NavigationProvider>
  )
}
