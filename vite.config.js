import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const MENU_FILE = path.join(ROOT, 'public', 'menu.json')

const readMenu = () => {
  try {
    return fs.readFileSync(MENU_FILE, 'utf8')
  } catch {
    return null
  }
}

// ------------------------------------------------------------
// Menu Maker API — de app (toets M) leest en schrijft
// public/menu.json via GET/POST /api/menu (dev- én preview-server).
// Zo is de workflow: bewerken → Opslaan → klaar (bestand op schijf).
// ------------------------------------------------------------
function menuApi() {
  const handler = (broadcast) => (req, res, next) => {
    const url = (req.url || '').split('?')[0]
    if (url !== '/api/menu') return next()

    if (req.method === 'GET') {
      const body = readMenu()
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.setHeader('Cache-Control', 'no-store')
      if (body == null) {
        res.statusCode = 404
        res.end(JSON.stringify({ ok: false, error: 'menu.json ontbreekt' }))
      } else {
        res.end(body)
      }
      return
    }

    if (req.method === 'POST') {
      let body = ''
      req.on('data', (chunk) => {
        body += chunk
        if (body.length > 3_000_000) req.destroy() // ter bescherming
      })
      req.on('end', () => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        try {
          const data = JSON.parse(body)
          if (!data || typeof data !== 'object' || !Array.isArray(data.cards)) {
            throw new Error('verwacht een object met een "cards"-lijst')
          }
          fs.writeFileSync(MENU_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8')
          res.end(JSON.stringify({ ok: true }))
          broadcast?.()
        } catch (err) {
          res.statusCode = 400
          res.end(JSON.stringify({ ok: false, error: String((err && err.message) || err) }))
        }
      })
      return
    }

    res.statusCode = 405
    res.end(JSON.stringify({ ok: false, error: 'alleen GET of POST' }))
  }

  return {
    name: 'menu-api',
    configureServer(server) {
      server.middlewares.use(
        handler(() => server.ws?.send?.({ type: 'custom', event: 'menu-saved' }))
      )
    },
    configurePreviewServer(preview) {
      preview.middlewares.use(
        handler(() => preview.ws?.send?.({ type: 'custom', event: 'menu-saved' }))
      )
    },
  }
}

// Twee bouwmodes, zelfde styling en functionaliteit:
//   --mode offline  → alles in één index.html (USB-stick, file://, offline)
//   --mode web      → aparte, gehashte assets (Vercel / elke statische host)
// De web-build laadt sneller: grote afbeeldingen en fonts worden niet als
// base64 in het HTML-document geplakt, blijven apart browser-cachebaar en
// kunnen parallel met de JS/CSS binnenkomen.
export default defineConfig(({ mode, command }) => {
  const isOffline = mode === 'offline' && command === 'build'

  return {
    plugins: [react(), ...(isOffline ? [viteSingleFile()] : []), menuApi()],
    // Ingebouwde fallback = exact de inhoud van menu.json op bouwmoment,
    // zodat de offline single-file nooit kan verouderen t.o.v. public/menu.json.
    define: {
      __MENU_FALLBACK__: JSON.stringify(readMenu() || '{}'),
    },
    // relative base zodat de build overal draait (submap, USB stickje, etc.)
    base: './',
    server: { host: true },
    preview: { host: true },
    build: isOffline
      ? {
          // alles (JS, CSS, fonts, logo) wordt in één index.html geïnlineerd:
          // dubbelklikbaar en volledig offline zonder server
          assetsInlineLimit: 100000000,
          chunkSizeWarningLimit: 100000000,
          cssCodeSplit: false,
        }
      : {
          target: 'es2020',
          cssCodeSplit: true,
          // JS/CSS worden aparte bestanden met hash in de naam; die mogen
          // lang gecachet worden (zie vercel.json).
          chunkSizeWarningLimit: 1500,
        },
  }
})
