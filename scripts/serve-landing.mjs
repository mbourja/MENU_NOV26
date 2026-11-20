// Kleine statische server voor landing/ — alleen voor lokale preview/audits.
// Gebruik: node scripts/serve-landing.mjs  [poort standaard 4479]
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { join, extname } from 'node:path'

const ROOT = join(process.cwd(), 'landing')
const PORT = Number(process.argv[2] || 4479)

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  let file = url.pathname === '/' ? 'index.html' : url.pathname.slice(1)
  file = file.replace(/\.\./g, '').replace(/\\/g, '')
  try {
    const buf = await readFile(join(ROOT, file))
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' })
    res.end(buf)
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('404')
  }
}).listen(PORT, () => console.log(`landing preview op http://localhost:${PORT}`))
