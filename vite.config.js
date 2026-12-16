import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import vault from './tools/vault-plugin.js'

export default defineConfig({
  plugins: [react(), vault()],
  // Relative paths, so the built site also works inside a sub-folder when hosted.
  base: '/MC-HNY/',
})
