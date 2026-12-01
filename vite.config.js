import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { syncAssets } from './scripts/sync-assets.mjs'

// Live-sync: drop/replace/rename any image in public/portfolio while `npm run dev` is running
// and the manifest (and converted .jfif/.heic/etc.) refreshes automatically.
function portfolioAssetsPlugin() {
  return {
    name: 'portfolio-assets-sync',
    configureServer(server) {
      let timer
      const trigger = (file) => {
        const f = file.replace(/\\/g, '/')
        if (!f.includes('/public/portfolio/') || f.includes('/_converted/')) return
        clearTimeout(timer)
        timer = setTimeout(() => {
          syncAssets({ quiet: true }).catch((err) => console.warn('[sync-assets]', err.message))
        }, 250)
      }
      server.watcher.on('add', trigger)
      server.watcher.on('change', trigger)
      server.watcher.on('unlink', trigger)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), portfolioAssetsPlugin()],
})
