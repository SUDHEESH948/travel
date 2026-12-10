import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

function folderImages(folder: string): Plugin {
  const manifestPath = `${folder}/images.json`
  let directory: string

  function manifest() {
    const images = existsSync(directory) ? readdirSync(directory, { withFileTypes: true }) : []
    return JSON.stringify(images
      .filter((entry) => entry.isFile() && /\.(avif|bmp|gif|ico|jpe?g|png|svg|webp)$/i.test(entry.name))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true })))
  }

  return {
    name: `folder-images:${folder}`,
    configResolved(config) {
      directory = resolve(config.publicDir, folder)
    },
    configureServer(server) {
      const path = `${server.config.base}${manifestPath}`
      server.middlewares.use((request, response, next) => {
        if (request.url?.split('?')[0] !== path) return next()
        response.setHeader('Content-Type', 'application/json')
        response.setHeader('Cache-Control', 'no-store')
        response.end(manifest())
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: manifestPath, source: manifest() })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), folderImages('travel/rewive'), folderImages('travel/happy-customers')],
})
