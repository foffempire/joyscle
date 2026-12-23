import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Exposes every PDF in public/certs to the app so newly added certificates
// appear automatically without editing source files.
function certificatesManifest() {
  const virtualId = 'virtual:certificates'
  const resolvedId = `\0${virtualId}`
  let certsDir = ''

  const scanCertificates = () => {
    if (!certsDir || !fs.existsSync(certsDir)) return []
    const thumbsDir = path.join(certsDir, 'thumbs')
    return fs
      .readdirSync(certsDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.pdf'))
      .map((entry) => {
        const name = entry.name.replace(/\.pdf$/i, '')
        let thumbnail = null
        for (const ext of ['webp', 'png', 'jpg', 'jpeg']) {
          const thumbName = `${name}.${ext}`
          if (fs.existsSync(path.join(thumbsDir, thumbName))) {
            thumbnail = `/certs/thumbs/${thumbName}`
            break
          }
        }
        return { file: entry.name, url: `/certs/${entry.name}`, name, thumbnail }
      })
      .sort((a, b) => a.file.localeCompare(b.file))
  }

  return {
    name: 'joyscle-certificates-manifest',
    configResolved(config) {
      certsDir = path.resolve(config.root, 'public/certs')
    },
    resolveId(id) {
      if (id === virtualId) return resolvedId
      return null
    },
    load(id) {
      if (id !== resolvedId) return null
      const items = scanCertificates()
      for (const item of items) {
        this.addWatchFile(path.join(certsDir, item.file))
      }
      return `export default ${JSON.stringify(items)}`
    },
    configureServer(server) {
      if (!certsDir) return
      server.watcher.add(certsDir)
      const reloadIfCertificate = (file) => {
        const full = path.resolve(file)
        if (!full.startsWith(certsDir)) return
        const mod = server.moduleGraph.getModuleById(resolvedId)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', reloadIfCertificate)
      server.watcher.on('unlink', reloadIfCertificate)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), certificatesManifest()],
})
